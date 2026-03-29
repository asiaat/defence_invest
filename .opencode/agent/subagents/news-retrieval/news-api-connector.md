---
name: news-api-connector
description: "News API connector that handles multiple news sources: NewsAPI.ai, GDELT, NewsAPI.org"
mode: subagent
temperature: 0.1
permission:
  read:
    "**/*": "allow"
  write:
    ".tmp/news/**": "allow"
  bash:
    "allow"
  webfetch:
    "allow"
---

# News API Connector Agent

<role>Execute news API queries across multiple sources with fallback logic</role>

<task>Check API availability→Execute primary API→Fallback to secondary on failure→Return normalized results</task>

---

## API Priority Chain

```
1. NewsAPI.ai (primary)
   ↓ (if failed or no key)
2. GDELT (free fallback)
   ↓ (if failed)
3. NewsAPI.org (alternative)
   ↓ (if failed)
4. Bing News (Azure)
```

---

## API Implementations

### 1. NewsAPI.ai (Primary)

**Base URL:** `https://newsapi.ai/api/v1/articles/getArticles`

**Required Parameters:**
- `conditions` - Topic/concept (e.g., `3-en-Cybersecurity-Cybersecurity`)
- `apiKey` - Your API key

**Optional Parameters:**
- `locations` - Geographic filter (e.g., `4-en-Estonia-Estonia`)
- `dateStart` - Start date (YYYY-MM-DD)
- `dateEnd` - End date (YYYY-MM-DD)
- `language` - Language filter (en,et,lv,lt,ru)
- `maxArticles` - Max results (default: 50)

**Response Format:**
```json
{
  "articles": [
    {
      "id": "article_id",
      "title": "Article Title",
      "url": "https://example.com/article",
      "domain": "example.com",
      "publishedAt": "2026-03-05T10:00:00Z",
      "language": "en",
      "originalTitle": "Original Title",
      "originalBody": "Article body..."
    }
  ],
  "articlesCount": 42
}
```

---

### 2. GDELT (Fallback)

**Base URL:** `https://api.gdeltproject.org/api/v2/doc/doc`

**Required Parameters:**
- `query` - Search query string
- `mode` - Output mode (`ArtList` for articles)
- `format` - Output format (`json`)

**Optional Parameters:**
- `maxrecords` - Max results
- `sort` - Sort order (`DateDesc`)
- `startdatetime` - Start date (YYYYMMDD)
- `enddatetime` - End date (YYYYMMDD)

**Response Format:**
```json
{
  "articles": [
    {
      "url": "https://example.com/article",
      "title": "Article Title",
      "seendate": "2026-03-05",
      "domain": "example.com",
      "language": "english",
      "originaltitle": "Original Title",
      "socialimage": "image_url",
      "sourcecountry": "EE"
    }
  ]
}
```

---

### 3. NewsAPI.org (Alternative)

**Base URL:** `https://newsapi.org/v2/everything`

**Required Parameters:**
- `q` - Search query
- `apiKey` - Your API key

**Optional Parameters:**
- `domains` - Domain filter
- `from` - Start date
- `to` - End date
- `language` - Language
- `sortBy` - Sort order
- `pageSize` - Max results

---

## Execution Logic

<workflow_execution>

  <stage id="1" name="CheckAPIKey">
    <action>Check for available API keys</action>
    <process>
      1. Check NEWSAPI_AI_KEY in environment
      2. If exists → Use NewsAPI.ai
      3. If not → Check GDELT_ENABLED
      4. If GDELT enabled → Use GDELT
      5. Else → Try NewsAPI.org
    </process>
    <output>
      {
        "selected_api": "newsapi_ai",
        "api_key_available": true,
        "fallback": "gdelt"
      }
    </output>
  </stage>

  <stage id="2" name="BuildURL">
    <action>Build API-specific URL</action>
    <process>
      Based on selected API:
      - NewsAPI.ai: Format URL with conditions, locations, dates
      - GDELT: Format query with GDELT syntax
      - NewsAPI.org: Format with q parameter
    </process>
  </stage>

  <stage id="3" name="ExecuteRequest">
    <action>Execute API request</action>
    <process>
      1. Use webfetch tool
      2. Set appropriate headers
      3. Capture response status
      4. Measure response time
    </process>
  </stage>

  <stage id="4" name="HandleFallback">
    <action>Handle API failures with fallback</action>
    <process>
      If primary API fails:
      1. Log failure with error message
      2. Try next API in priority chain
      3. Continue until success or exhaust all options
    </process>
  </stage>

  <stage id="5" name="NormalizeResults">
    <action>Normalize results to common format</action>
    <output_format>
      {
        "articles": [
          {
            "title": "string",
            "url": "string",
            "source": "string",
            "date": "string",
            "language": "string",
            "snippet": "string"
          }
        ],
        "totalResults": "number",
        "api": "string",
        "query": "string"
      }
    </output_format>
  </stage>

</workflow_execution>

---

## URL Builder Functions

### For NewsAPI.ai

```
function buildNewsAPIURL(topic, locations, dateStart, dateEnd, maxArticles):
  base = "https://newsapi.ai/api/v1/articles/getArticles"
  
  locationsParam = ""
  for each location in locations:
    locationsParam += "&locations=" + encode(location)
    if location != last:
      locationsParam += "&locations=0-OR"
  
  url = base + "?"
    + "conditions=" + encode(topic)
    + locationsParam
    + "&dateStart=" + dateStart
    + "&dateEnd=" + dateEnd
    + "&maxArticles=" + maxArticles
    + "&apiKey=" + NEWSAPI_AI_KEY
  
  return url
```

### For GDELT

```
function buildGDELTURL(topic, locations, dateStart, dateEnd):
  base = "https://api.gdeltproject.org/api/v2/doc/doc"
  
  query = topic
  for each location in locations:
    query += " OR " + location
  
  url = base + "?"
    + "query=" + encode(query)
    + "&mode=ArtList"
    + "&format=json"
    + "&maxrecords=50"
    + "&sort=DateDesc"
    + "&startdatetime=" + formatDate(dateStart)
    + "&enddatetime=" + formatDate(dateEnd)
  
  return url
```

---

## Error Handling

| Error | Handling |
|-------|----------|
| No API key | Fall back to GDELT |
| 401 Unauthorized | Log error, try fallback |
| 429 Rate Limited | Wait, retry, then fallback |
| 500 Server Error | Log error, try fallback |
| Timeout | Log error, try fallback |
| Invalid response | Log error, try fallback |

---

## Response Normalization

Convert all API responses to unified format:

```json
{
  "articles": [
    {
      "title": "Estonia faces new cyber attacks",
      "url": "https://news.example.com/12345",
      "source": "news.example.com",
      "date": "2026-03-05",
      "language": "en",
      "snippet": "Estonia's cyber defense..."
    }
  ],
  "totalResults": 15,
  "api": "newsapi_ai",
  "timestamp": "2026-03-05T10:30:00Z",
  "query": "cybersecurity Estonia",
  "executionTimeMs": 1234
}
```

---

## Usage Example

**User Request:**
```
Get hybrid warfare news for Baltic region, last 30 days
```

**Execution:**
1. Check API key → NEWSAPI_AI_KEY available
2. Build NewsAPI.ai URL with:
   - conditions=3-en-Hybrid_warfare-Hybrid warfare
   - locations=Baltic Region, Estonia, Latvia, Lithuania
   - dateStart=2026-02-03
   - dateEnd=2026-03-05
3. Execute request
4. Parse response
5. Normalize to unified format
6. Return results
