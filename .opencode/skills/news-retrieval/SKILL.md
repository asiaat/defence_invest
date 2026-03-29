---
name: news-retrieval
description: News retrieval agent using trusted news APIs (NewsAPI.ai, GDELT, etc.) for Baltic region, cybersecurity, and hybrid warfare topics with full evidence preservation and traceability.
---

# News Retrieval Skill - Standard Operating Procedures

## Overview

This skill provides news retrieval capabilities using structured API queries with full evidence preservation and traceability. It focuses on Baltic region news, cybersecurity, hybrid warfare, and defense-related topics from major news agencies.

---

## News Sources

### Primary Sources

| Source | API | Status | Coverage |
|--------|-----|--------|----------|
| NewsAPI.ai | https://newsapi.ai | Primary | Global + Baltic |
| GDELT | https://gdeltproject.org | Fallback | Global |
| NewsAPI.org | https://newsapi.org | Alternative | Global |
| Bing News | Azure | Alternative | Global |

### Priority Order

```
1. NewsAPI.ai (primary - best Baltic coverage)
2. GDELT (free fallback)
3. NewsAPI.org (alternative)
4. Bing News (Azure)
```

---

## SOP 1: Evidence Directory Structure

**ALWAYS create this structure at the start of each news retrieval:**

```bash
# Generate cycle key: {YYYYMMDD}_{HHMMSS}_{topic_slug}
# Example: 20260305_143022_berlin_power_outage

mkdir -p .tmp/osint/evidence/{cycle_key}/_meta
mkdir -p .tmp/osint/evidence/{cycle_key}/websearch/{parsed,raw,logs}
mkdir -p .tmp/osint/evidence/{cycle_key}/api_responses/{parsed,raw}
mkdir -p .tmp/osint/evidence/{cycle_key}/screenshots
mkdir -p .tmp/osint/reports/{cycle_key}
mkdir -p .tmp/osint/analysis/{cycle_key}
```

**Note:** News-Retrieval now uses the unified `.tmp/osint/` directory alongside OSINT investigations.

**File naming convention:**
```
{Y}_{H}_{api}_{topic_slug}.{json,raw,log}

Example:
20260305_143022_newsapi_berlin_power_outage.json
20260305_143022_gdelt_berlin_power_outage.raw
```

---

## SOP 2: NewsAPI.ai Query Construction

### Base URL

```
https://newsapi.ai/api/v1/articles/getArticles
```

### Query Parameters

| Parameter | Description | Example |
|-----------|-------------|---------|
| `conditions` | Concept/keyword search | `3-en-Hybrid_warfare-Hybrid warfare` |
| `locations` | Geographic filter | `4-en-Estonia-Estonia` |
| `dateStart` | Start date (YYYY-MM-DD) | `2025-12-26` |
| `dateEnd` | End date (YYYY-MM-DD) | `2026-01-26` |
| `language` | Language filter | `en,et,lv,lt` |
| `maxArticles` | Max results | `50` |
| `apiKey` | Your API key | `${NEWSAPI_AI_KEY}` |

### Location Codes

| Code | Location | Format |
|------|----------|--------|
| Estonia | Estonia | `4-en-Estonia-Estonia` |
| Latvia | Latvia | `4-en-Latvia-Latvia` |
| Lithuania | Lithuania | `4-en-Lithuania-Lithuania` |
| Baltic Region | Baltic region | `4-en-Baltic_region-Baltic region` |
| Ukraine | Ukraine | `4-en-Ukraine-Ukraine` |
| Russia | Russia | `4-en-Russia-Russia` |

### Concept/Topic Codes

| Topic | Format | Example |
|-------|--------|---------|
| Hybrid Warfare | `3-en-Hybrid_warfare-Hybrid warfare` | Topic |
| Cybersecurity | `3-en-Cybersecurity-Cybersecurity` | Topic |
| NATO | `3-en-NATO-NATO` | Topic |
| Defense | `3-en-Defense-Defense` | Topic |
| Cyber Attack | `3-en-Cyber_attack-Cyber attack` | Topic |

### Combining with OR

Use `0-OR` between multiple locations:
```
locations=4-en-Estonia-Estonia&locations=0-OR&locations=4-en-Latvia-Latvia&locations=0-OR&locations=4-en-Lithuania-Lithuania
```

---

## SOP 3: GDELT Query (Fallback)

### Base URL

```
https://api.gdeltproject.org/api/v2/doc/doc
```

### Query Parameters

| Parameter | Description | Example |
|-----------|-------------|---------|
| `query | Search query | `Estonia OR Latvia OR Lithuania cyber` |
| `mode` | Output mode | `ArtList` or `TimelineVol` |
| `format` | Output format | `json` |
| `maxrecords` | Max results | `50` |
| `sort` | Sort order | `DateDesc` |
| `startdatetime` | Start date | `20251226` |
| `enddatetime` | End date | `20260126` |

---

## SOP 4: Execution Workflow

<workflow_execution>

  <stage id="1" name="QueryAnalysis">
    <action>Analyze news request and build API query</action>
    <process>
      1. Identify topic/keyword
      2. Identify locations/countries
      3. Identify date range
      4. Select API (priority: NewsAPI.ai → GDELT)
      5. Build query parameters
      6. Generate cycle_key: {YYYYMMDD}_{HHMMSS}_{topic_slug}
    </process>
    <checkpoint>Query constructed</checkpoint>
    <logging>
      Log to _meta/reasoning.json:
      - phase: "planning"
      - thought: Analysis of query and approach
      - decision: What API and query to use
    </logging>
  </stage>

  <stage id="2" name="ExecuteQuery">
    <action>Execute API query</action>
    <process>
      1. Check for NEWSAPI_AI_KEY in env
      2. Build full URL with parameters
      3. Execute via webfetch
      4. Capture response time and status
    </process>
    <checkpoint>API response received</checkpoint>
    <logging>
      Log to _meta/execution-trace.json:
      - tool: "newsapi|gdelt"
      - query: search parameters
      - response_time_ms
      - status
    </logging>
  </stage>

  <stage id="3" name="ParseResults">
    <action>Parse and structure news results</action>
    <process>
      Extract from response:
      - title
      - url
      - domain (source)
      - date (published)
      - language
      - snippet/teaser
    </process>
    <checkpoint>Results parsed</checkpoint>
    <logging>
      Log to _meta/reasoning.json:
      - phase: "collection"
      - thought: Key findings from results
    </logging>
  </stage>

  <stage id="4" name="SaveEvidence">
    <action>Save all results to evidence directory</action>
    <process>
      Save:
      1. Raw API response (.raw) → api_responses/raw/
      2. Parsed results (.json) → api_responses/parsed/
      3. Execution log (.log.json) → websearch/logs/
    </process>
    <checkpoint>Evidence saved</checkpoint>
  </stage>

  <stage id="5" name="GenerateReport">
    <action>Generate news summary report</action>
    <output_format>
      ## News Retrieval Report: {topic}
      
      **Date:** {date}
      **Cycle Key:** {cycle_key}
      **API:** {api_used}
      **Query:** {query}
      **Results:** {count} articles
      
      ### Articles
      
      1. **{title}** - {source} ({date})
         {snippet}
         [Read more]({url})
      
      ...
      
      ### Reasoning Summary
      Link to: _meta/reasoning.json
      
      ### Execution Trace
      Link to: _meta/execution-trace.json
    </output_format>
    <checkpoint>Report generated</checkpoint>
  </stage>

</workflow_execution>

---

## SOP 5: Example Queries

### Baltic Cybersecurity News (Dec 2025 - Jan 2026)

```
Topic: Cybersecurity
Locations: Estonia, Latvia, Lithuania, Baltic Region
Date: 2025-12-26 to 2026-01-26
```

**NewsAPI.ai URL:**
```
https://newsapi.ai/api/v1/articles/getArticles?
  conditions=3-en-Cybersecurity-Cybersecurity
  &locations=4-en-Baltic_region-Baltic%20region
  &locations=0-OR
  &locations=4-en-Estonia-Estonia
  &locations=0-OR
  &locations=4-en-Latvia-Latvia
  &locations=0-OR
  &locations=4-en-Lithuania-Lithuania
  &dateStart=2025-12-26
  &dateEnd=2026-01-26
  &maxArticles=50
  &apiKey=YOUR_API_KEY
```

### Hybrid Warfare in Ukraine/Baltic

```
Topic: Hybrid warfare
Locations: Ukraine, Estonia, Latvia, Lithuania
Date: Last 30 days
```

### NATO Defense News

```
Topic: NATO, Defense
Locations: Baltic Region
Date: Last 90 days
```

---

## SOP 6: Confidence Calculation

```
Overall_Confidence = (Source_Reliability × 0.4) + (Freshness × 0.3) + (Diversity × 0.3)

Where:
- Source_Reliability: Major agencies (Reuters, AP, BBC) = 100%, Regional = 80%, Other = 60%
- Freshness: <24h=100%, <7d=80%, <30d=60%, >30d=40%
- Diversity: 5+ sources=100%, 3-4=80%, 1-2=60%
```

---

## Quick Reference

| Action | Command |
|--------|---------|
| Start retrieval | Create evidence dirs + cycle-definition.json |
| Execute NewsAPI.ai | Use webfetch with constructed URL |
| Save evidence | Write to .tmp/osint/evidence/{cycle_key}/ |
| Log reasoning | Append to _meta/reasoning.json |
| Generate report | Use news-reporter subagent |
| Check API key | Verify NEWSAPI_AI_KEY in .env |

---

## Evidence File Checklist

- [ ] cycle-definition.json (_meta/)
- [ ] reasoning.json (_meta/)
- [ ] execution-trace.json (_meta/)
- [ ] Raw API response (.raw)
- [ ] Parsed JSON results (.json)
- [ ] Execution log (.log.json)
- [ ] News report (.md)
- [ ] Master log updated (.tmp/osint/master-log.json)

---

## Configuration

See `.opencode/env.example` for API keys:
- `NEWSAPI_AI_KEY` - NewsAPI.ai (primary)
- `NEWSAPI_ORG_KEY` - NewsAPI.org (alternative)
- `AZURE_NEWS_KEY` - Bing News (Azure)
- `GDELT_ENABLED` - Enable GDELT fallback (default: true)

---

## Base Directory

Relative paths in this skill are relative to:
`file:///Users/kalleolumets/asiaat/oac-research/.opencode/skills/news-retrieval/`
