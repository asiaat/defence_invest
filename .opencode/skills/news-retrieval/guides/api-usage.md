# NewsAPI.ai API Usage Guide

This guide covers how to use the NewsAPI.ai API for the News Retrieval Agent.

---

## Getting Started

### 1. Get API Key

1. Visit https://newsapi.ai/
2. Click "Get API Key"
3. Choose a plan (Sandbox is free, $0/month)
4. Copy your API key

### 2. Add to Environment

Add to your `.env` file:
```bash
NEWSAPI_AI_KEY=your_api_key_here
```

---

## API Endpoints

### Get Articles (Primary Endpoint)

```
GET https://newsapi.ai/api/v1/articles/getArticles
```

### Get Events (Timeline)

```
GET https://newsapi.ai/api/v1/events/getEvents
```

---

## Parameters Reference

### Required Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `apiKey` | string | Your API key |
| One of: `conditions`, `q`, `source` | string | Search criteria |

### Optional Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `conditions` | string | - | Concept search |
| `q` | string | - | Keyword search |
| `source` | string | - | Source filter |
| `sourceGroups` | string | - | Source group filter |
| `locations` | string | - | Geographic filter |
| `dateStart` | date | - | Start date (YYYY-MM-DD) |
| `dateEnd` | date | - | End date (YYYY-MM-DD) |
| `language` | string | all | Language filter (en,et,lv,lt) |
| `maxArticles` | int | 100 | Max results |
| `page` | int | 1 | Page number |
| `sortBy` | string | relevancy | Sort: relevancy, date, social |

---

## Location Format

### Single Location
```
locations=4-en-Estonia-Estonia
```

### Multiple Locations (with OR)
```
locations=4-en-Estonia-Estonia&locations=0-OR&locations=4-en-Latvia-Latvia&locations=0-OR&locations=4-en-Lithuania-Lithuania
```

### Location Code Structure

```
{type}-{language}-{name}

Types:
- 4 = Country/Region (most specific)
- 3 = Sub-country
- 2 = Country group
- 1 = Continent
- 0 = OR operator
```

### Location Examples

| Location | Code |
|----------|------|
| Estonia | `4-en-Estonia-Estonia` |
| Latvia | `4-en-Latvia-Latvia` |
| Lithuania | `4-en-Lithuania-Lithuania` |
| Baltic Region | `4-en-Baltic_region-Baltic%20region` |
| Ukraine | `4-en-Ukraine-Ukraine` |
| Russia | `4-en-Russia-Russia` |
| Poland | `4-en-Poland-Poland` |
| Finland | `4-en-Finland-Finland` |
| Sweden | `4-en-Sweden-Sweden` |

---

## Concept/Topic Format

### Single Concept
```
conditions=3-en-Cybersecurity-Cybersecurity
```

### Multiple Concepts (with AND/OR)
```
conditions=3-en-Cybersecurity-Cybersecurity&conditions=0-AND&conditions=3-en-Cyber_attack-Cyber%20attack
```

### Concept Code Structure

```
{type}-{language}-{id}-{name}

Types:
- 3 = Topic/Concept (most common)
- 2 = Entity type
- 1 = Industry
```

### Concept Examples

| Concept | Code |
|---------|------|
| Cybersecurity | `3-en-Cybersecurity-Cybersecurity` |
| Hybrid warfare | `3-en-Hybrid_warfare-Hybrid%20warfare` |
| Cyber attack | `3-en-Cyber_attack-Cyber%20attack` |
| NATO | `3-en-NATO-NATO` |
| Defense | `3-en-Defense-Defense` |
| Intelligence | `3-en-Intelligence-Intelligence` |
| Terrorism | `3-en-Terrorism-Terrorism` |
| Disinformation | `3-en-Disinformation-Disinformation` |
| Energy security | `3-en-Energy_security-Energy%20security` |
| Border security | `3-en-Border_security-Border%20security` |

---

## Example API Calls

### Example 1: Baltic Cybersecurity

```bash
curl "https://newsapi.ai/api/v1/articles/getArticles?\
  conditions=3-en-Cybersecurity-Cybersecurity\
  &locations=4-en-Estonia-Estonia\
  &locations=0-OR\
  &locations=4-en-Latvia-Latvia\
  &locations=0-OR\
  &locations=4-en-Lithuania-Lithuania\
  &dateStart=2026-02-01\
  &dateEnd=2026-03-05\
  &maxArticles=50\
  &apiKey=YOUR_KEY"
```

### Example 2: Hybrid Warfare

```bash
curl "https://newsapi.ai/api/v1/articles/getArticles?\
  conditions=3-en-Hybrid_warfare-Hybrid%20warfare\
  &locations=4-en-Baltic_region-Baltic%20region\
  &dateStart=2025-12-01\
  &dateEnd=2026-03-05\
  &maxArticles=50\
  &language=en\
  &apiKey=YOUR_KEY"
```

### Example 3: Multiple Topics

```bash
curl "https://newsapi.ai/api/v1/articles/getArticles?\
  conditions=3-en-NATO-NATO\
  &conditions=0-AND\
  &conditions=3-en-Defense-Defense\
  &locations=4-en-Estonia-Estonia\
  &dateStart=2026-01-01\
  &dateEnd=2026-03-05\
  &maxArticles=30\
  &apiKey=YOUR_KEY"
```

---

## Response Format

### Success Response

```json
{
  "articles": [
    {
      "id": "article_123456",
      "title": "Estonia Reports New Cyber Attack",
      "url": "https://postimees.ee/12345",
      "domain": "postimees.ee",
      "publishedAt": "2026-03-05T10:30:00Z",
      "language": "et",
      "originalTitle": "Eesti teatas uuest küberrünnakust",
      "originalBody": "Article body text...",
      "sourceCountry": "EE",
      "sourceRank": 1000,
      "relevancy": 0.95
    }
  ],
  "articlesCount": 1,
  "page": 1,
  "totalArticlesCount": 42
}
```

### Error Response

```json
{
  "error": {
    "code": "invalid_api_key",
    "message": "Invalid API key provided"
  }
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| `invalid_api_key` | API key is invalid or missing |
| `rate_limit_exceeded` | Too many requests |
| `invalid_parameter` | Invalid parameter value |
| `quota_exceeded` | Monthly quota exceeded |

---

## Rate Limits

| Plan | Requests/month | Requests/minute |
|------|----------------|-----------------|
| Sandbox | 500 | 10 |
| Developer | 10,000 | 50 |
| Business | 100,000 | 500 |

---

## Best Practices

1. **Cache Results:** Store results for 1 hour minimum
2. **Use Specific Queries:** More specific = better results
3. **Combine Location + Topic:** Both for targeted results
4. **Sort by Relevancy:** Default is usually best
5. **Limit Results:** Start small, increase as needed

---

## Sandbox Mode

The Sandbox plan provides:
- 500 requests/month
- 10 requests/minute
- Full API functionality
- Perfect for testing

**Sandbox URL:**
```
https://newsapi.ai/api/v1/articles/getArticles
```

---

## Alternative: GDELT (Free Fallback)

If NewsAPI.ai is unavailable, use GDELT:

```bash
curl "https://api.gdeltproject.org/api/v2/doc/doc?\
  query=Estonia cyber attack\
  &mode=ArtList\
  &format=json\
  &maxrecords=50\
  &sort=DateDesc"
```

GDELT is free and requires no API key!

---

## Quick Reference Card

```
┌─────────────────────────────────────────────────────────────┐
│ NEWSAPI.AI QUICK REFERENCE                                  │
├─────────────────────────────────────────────────────────────┤
│ Endpoint:  https://newsapi.ai/api/v1/articles/getArticles │
│ Auth:      apiKey parameter                                 │
│                                                             │
│ Required:  apiKey + (conditions OR q OR source)            │
│                                                             │
│ Format:    locations=4-en-{NAME}-{Name}                    │
│             conditions=3-en-{ID}-{Name}                     │
│                                                             │
│ Date:      dateStart=YYYY-MM-DD                           │
│             dateEnd=YYYY-MM-DD                             │
│                                                             │
│ Max:       maxArticles=50 (default 100)                   │
└─────────────────────────────────────────────────────────────┘
```
