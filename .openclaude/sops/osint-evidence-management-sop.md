# SOP: OSINT Evidence Management & Master Log

## Purpose
This SOP describes how to properly save evidence and update logs during OSINT investigations.

## Overview

| Element | Value |
|---------|-------|
| **SOP ID** | OSINT-003 |
| **Version** | 1.0 |
| **Created** | 2026-03-12 |

---

## Evidence Categories

### 1. Web Search Evidence
```
Location: raw_data/websearch/
├── parsed/     # Structured JSON results
├── raw/        # Raw API responses
└── logs/       # Execution logs
```

### 2. Social Media Evidence
```
Location: raw_data/social/
├── parsed/     # Profile data
├── raw/        # Raw responses
└── logs/       # Execution logs
```

### 3. Reconnaissance Evidence
```
Location: raw_data/recon/
├── parsed/     # WHOIS, DNS, etc.
├── raw/        # Raw responses
└── logs/       # Execution logs
```

### 4. Geo-Intelligence Evidence
```
Location: raw_data/geo/
├── parsed/     # Geocoding results
├── raw/        # Raw responses
└── logs/       # Execution logs
```

### 5. Visual Evidence
```
Location: captures/screenshots/
└── {YYYYMMDD}_{HHMM}_{source}_{description}.png
```

---

## File Naming Convention

| Type | Format | Example |
|------|--------|---------|
| Cycle key | `{Y}{M}{D}_{H}{M}{S}_{slug}` | `20260312_120000_koos_party` |
| Web search | `{Y}{M}{D}_{H}{M}_{tool}_{hash}.json` | `20260312_120500_ws_koos.json` |
| Screenshot | `{Y}_{H}_{source}_{desc}.png` | `20260312_1205_website_homepage.png` |
| Report | `cycle_{n}_report.md` | `cycle_1_report.md` |

---

## Master Log Structure

**Location:** `.tmp/osint/master-log.json`

```json
{
  "last_updated": "ISO8601 timestamp",
  "total_investigations": N,
  "investigations": [
    {
      "cycle_key": "unique identifier",
      "topic": "investigation title",
      "signal": "signal type",
      "created_at": "ISO8601",
      "status": "complete|partial|in_progress",
      "confidence": 0-100,
      "run_mode": "goal_based|cycle_based",
      "fixed_cycles": N,
      "path": "investigations/{cycle_key}",
      "summary": "brief description"
    }
  ]
}
```

---

## Daily Log Structure

**Location:** `.tmp/osint/daily/{YYYY-MM-DD}.json`

```json
{
  "date": "YYYY-MM-DD",
  "investigations_started": [
    {
      "cycle_key": "unique identifier",
      "topic": "investigation title",
      "status": "in_progress"
    }
  ],
  "investigations_completed": [],
  "total_active": N
}
```

---

## Step-by-Step Procedure

### Step 1: Save Web Search Results

```python
# Save parsed results
save_to(".tmp/osint/investigations/{key}/raw_data/websearch/parsed/{timestamp}_{tool}_{hash}.json", {
    "query": "original query",
    "results": [...],
    "api_status": "success"
})

# Save raw response
save_to(".tmp/osint/investigations/{key}/raw_data/websearch/raw/{timestamp}_{tool}_{hash}.raw", raw_response)

# Save execution log
save_to(".tmp/osint/investigations/{key}/raw_data/websearch/logs/{timestamp}_{tool}_{hash}_log.json", {
    "execution_time_ms": 1234,
    "results_count": 20,
    "error": null
})
```

### Step 2: Save Screenshots

```python
# Save with descriptive name
save_screenshot(
    url="https://example.com",
    path=".tmp/osint/investigations/{key}/captures/screenshots/{date}_{time}_{source}_{description}.png"
)
```

### Step 3: Update Execution Trace

```python
# Add to _meta/execution-trace.json
update_json(".tmp/osint/investigations/{key}/_meta/execution-trace.json", {
    "tools_executed": [
        {
            "tool": "websearch",
            "query": "search query",
            "results_count": 20,
            "timestamp": "ISO8601"
        }
    ]
})
```

### Step 4: Update Reasoning Log

```python
# Add to _meta/reasoning.json
update_json(".tmp/osint/investigations/{key}/_meta/reasoning.json", {
    "reasoning_entries": [
        {
            "phase": "collection",
            "timestamp": "ISO8601",
            "thought": "analysis of results",
            "decision": "next search to run"
        }
    ]
})
```

### Step 5: Update Master Log

```python
# Read existing master log
master_log = read(".tmp/osint/master-log.json")

# Add new investigation
master_log["investigations"].append({
    "cycle_key": "new_key",
    "topic": "title",
    "status": "in_progress",
    "confidence": 0,
    "path": "investigations/new_key"
})

# Update timestamp
master_log["last_updated"] = current_timestamp()
master_log["total_investigations"] = len(master_log["investigations"])

# Save
write(".tmp/osint/master-log.json", master_log)
```

### Step 6: Update Daily Log

```python
# Read or create daily log
daily_log_path = f".tmp/osint/daily/{date}.json"
if exists(daily_log_path):
    daily_log = read(daily_log_path)
else:
    daily_log = {"date": date, "investigations_started": [], "investigations_completed": []}

# Add to started
if investigation not in daily_log["investigations_started"]:
    daily_log["investigations_started"].append({
        "cycle_key": key,
        "topic": topic,
        "status": "in_progress"
    })

# Save
write(daily_log_path, daily_log)
```

---

## Evidence Checklist

- [ ] cycle-definition.json (`_meta/`)
- [ ] reasoning.json (`_meta/`)
- [ ] execution-trace.json (`_meta/`)
- [ ] Parsed JSON results (`raw_data/*/parsed/`)
- [ ] Raw API response (`raw_data/*/raw/`)
- [ ] Execution logs (`raw_data/*/logs/`)
- [ ] Screenshots (`captures/screenshots/`)
- [ ] Downloads (`raw_data/downloads/`)
- [ ] Agent Report (`reports/cycle_{n}_report.md`)
- [ ] HTML Report (`reports/{name}_report.html`)
- [ ] Master log updated (`.tmp/osint/master-log.json`)
- [ ] Daily log updated (`.tmp/osint/daily/{date}.json`)

---

## Quality Requirements

1. **All evidence saved to correct paths**
2. **Naming convention followed**
3. **JSON files valid and properly formatted**
4. **Timestamps in ISO8601 format**
5. **Paths use forward slashes**
6. **No secrets/credentials in logs**

---

## Common Errors to Avoid

| Error | Prevention |
|-------|------------|
| Wrong path | Always use forward slashes |
| Invalid JSON | Validate before saving |
| Missing updates | Check all logs after cycle |
| Duplicate entries | Check before adding |
| Old timestamps | Use current UTC time |

---

## Related SOPs

- **OSINT-001**: Investigation Cycle
- **OSINT-RPT-001**: HTML Report Generation

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-03-12 | Initial version |

---

## References

- Folder Structure: See OSINT-001
- Template Location: `.opencode/skills/osint/templates/`
