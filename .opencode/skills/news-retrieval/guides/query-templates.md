# News Retrieval Query Templates

This guide provides ready-to-use query templates for the News Retrieval Agent.

---

## Quick Reference

### Basic Query Structure

| Parameter | Required | Description |
|-----------|----------|-------------|
| `topic` | Yes | Main concept/topic |
| `locations` | No | Countries/regions (default: Baltic) |
| `dateStart` | No | Start date (default: 30 days ago) |
| `dateEnd` | No | End date (default: today) |
| `language` | No | Language filter |

---

## Pre-built Templates

### 1. Baltic Cybersecurity

```json
{
  "topic": "Cybersecurity",
  "concept": "3-en-Cybersecurity-Cybersecurity",
  "locations": ["Estonia", "Latvia", "Lithuania", "Baltic Region"],
  "dateRange": "last_30_days",
  "maxArticles": 50
}
```

**Use for:** Finding cyber attacks, hacking, data breaches in Baltic countries

---

### 2. Hybrid Warfare

```json
{
  "topic": "Hybrid warfare",
  "concept": "3-en-Hybrid_warfare-Hybrid warfare",
  "locations": ["Estonia", "Latvia", "Lithuania", "Baltic Region", "Ukraine"],
  "dateRange": "last_90_days",
  "maxArticles": 50
}
```

**Use for:** Gray zone conflicts, disinformation, hybrid threats

---

### 3. NATO Baltic Defense

```json
{
  "topic": "NATO Defense",
  "concept": "3-en-NATO-NATO",
  "locations": ["Estonia", "Latvia", "Lithuania", "Baltic Region"],
  "dateRange": "last_90_days",
  "maxArticles": 50
}
```

**Use for:** Military exercises, troop movements, defense posture

---

### 4. Energy Security

```json
{
  "topic": "Energy Security",
  "concept": "3-en-Energy_security-Energy security",
  "locations": ["Estonia", "Latvia", "Lithuania", "Baltic Region"],
  "dateRange": "last_180_days",
  "maxArticles": 50
}
```

**Use for:** Gas, oil, electricity, energy policies

---

### 5. Border Security

```json
{
  "topic": "Border Security",
  "concept": "3-en-Border_security-Border security",
  "locations": ["Estonia", "Latvia", "Lithuania", "Poland", "Finland"],
  "dateRange": "last_90_days",
  "maxArticles": 50
}
```

**Use for:** Migration, border control, fencing

---

### 6. Disinformation

```json
{
  "topic": "Disinformation",
  "concept": "3-en-Disinformation-Disinformation",
  "locations": ["Estonia", "Latvia", "Lithuania", "Baltic Region", "Ukraine"],
  "dateRange": "last_30_days",
  "maxArticles": 50
}
```

**Use for:** Propaganda, fake news, information warfare

---

### 7. Cyber Attacks

```json
{
  "topic": "Cyber Attack",
  "concept": "3-en-Cyber_attack-Cyber attack",
  "locations": ["Estonia", "Latvia", "Lithuania"],
  "dateRange": "last_30_days",
  "maxArticles": 50
}
```

**Use for:** Malware, ransomware, hacking incidents

---

### 8. Intelligence Operations

```json
{
  "topic": "Intelligence",
  "concept": "3-en-Intelligence-Intelligence",
  "locations": ["Estonia", "Latvia", "Lithuania", "Russia"],
  "dateRange": "last_90_days",
  "maxArticles": 50
}
```

**Use for:** Espionage, spy operations, intelligence agencies

---

## Location Combinations

### Baltic States Only

```json
{
  "locations": [
    "Estonia",
    "Latvia", 
    "Lithuania"
  ]
}
```

### Baltic + Nordic

```json
{
  "locations": [
    "Estonia",
    "Latvia",
    "Lithuania",
    "Finland",
    "Sweden"
  ]
}
```

### Baltic + Ukraine

```json
{
  "locations": [
    "Estonia",
    "Latvia",
    "Lithuania",
    "Ukraine"
  ]
}
```

### Full Eastern Flank

```json
{
  "locations": [
    "Estonia",
    "Latvia",
    "Lithuania",
    "Poland",
    "Romania",
    "Ukraine"
  ]
}
```

---

## Date Range Presets

| Preset | Start Date | End Date |
|--------|------------|----------|
| `last_7_days` | Today - 7 days | Today |
| `last_30_days` | Today - 30 days | Today |
| `last_90_days` | Today - 90 days | Today |
| `last_180_days` | Today - 180 days | Today |
| `last_year` | Today - 365 days | Today |

---

## Example API Calls

### Your Original Query (Dec 2025 - Jan 2026)

**Request:**
```
hybrid warfare news in Baltic region from Dec 2025 - Jan 2026
```

**Constructed Query:**
```
Topic: Hybrid warfare
Concept: 3-en-Hybrid_warfare-Hybrid warfare
Locations: Baltic Region, Estonia, Latvia, Lithuania
Date Start: 2025-12-26
Date End: 2026-01-26
Max Articles: 50
```

**NewsAPI.ai URL:**
```
https://newsapi.ai/api/v1/articles/getArticles?
  conditions=3-en-Hybrid_warfare-Hybrid%20warfare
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
  &apiKey=YOUR_KEY
```

---

### Estonia Cyber Attack Yesterday

**Request:**
```
cyber attack in Estonia yesterday
```

**Constructed Query:**
```
Topic: Cyber attack
Concept: 3-en-Cyber_attack-Cyber%20attack
Locations: Estonia
Date Start: 2026-03-04
Date End: 2026-03-05
Max Articles: 20
```

---

### NATO Exercises This Year

**Request:**
```
NATO exercises Baltic region 2026
```

**Constructed Query:**
```
Topic: NATO military exercises
Concept: 3-en-NATO-NATO
Locations: Baltic Region, Estonia, Latvia, Lithuania
Date Start: 2026-01-01
Date End: 2026-03-05
Max Articles: 50
```

---

## Language Codes

| Code | Language |
|------|----------|
| en | English |
| et | Estonian |
| lv | Latvian |
| lt | Lithuanian |
| ru | Russian |
| pl | Polish |
| fi | Finnish |
| de | German |

---

## Topic Concept Codes

| Topic | Concept Code |
|-------|--------------|
| Cybersecurity | `3-en-Cybersecurity-Cybersecurity` |
| Hybrid Warfare | `3-en-Hybrid_warfare-Hybrid%20warfare` |
| Cyber Attack | `3-en-Cyber_attack-Cyber%20attack` |
| Defense | `3-en-Defense-Defense` |
| NATO | `3-en-NATO-NATO` |
| Intelligence | `3-en-Intelligence-Intelligence` |
| Disinformation | `3-en-Disinformation-Disinformation` |
| Energy Security | `3-en-Energy_security-Energy%20security` |
| Border Security | `3-en-Border_security-Border%20security` |
| Military | `3-en-Military-Military` |
| Terrorism | `3-en-Terrorism-Terrorism` |

---

## Tips

1. **Be Specific:** More specific topics yield better results
2. **Combine Topics:** Use multiple queries for broader coverage
3. **Check Dates:** Ensure date format is YYYY-MM-DD
4. **Limit Results:** Start with 20-50, increase if needed
5. **Use Fallback:** If primary API fails, GDELT is always available
