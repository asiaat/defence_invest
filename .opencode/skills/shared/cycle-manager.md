# Cycle Manager - OSINT/News Cycle Management Utility

## Overview

The Cycle Manager provides standardized functions for creating datetime-prefixed investigation folders, managing cycle logs, and maintaining full execution traces.

---

## Directory Structure

```
.tmp/osint/
├── master-log.json              # Unified index of all investigations/cycles
├── evidence/
│   ├── {YYYYMMDD}_{HHMMSS}_{topic_slug}/
│   │   ├── _meta/
│   │   │   ├── cycle-definition.json    # Topic, goal, parameters
│   │   │   ├── reasoning.json           # Full model reasoning log
│   │   │   └── execution-trace.json    # All tools/subagents executed
│   │   ├── websearch/
│   │   │   ├── parsed/
│   │   │   ├── raw/
│   │   │   └── logs/
│   │   ├── recon/
│   │   │   ├── parsed/
│   │   │   ├── raw/
│   │   │   └── logs/
│   │   ├── social/
│   │   │   ├── parsed/
│   │   │   ├── raw/
│   │   │   └── logs/
│   │   ├── geo/
│   │   │   ├── parsed/
│   │   │   ├── raw/
│   │   │   └── logs/
│   │   ├── screenshots/
│   │   ├── downloads/
│   │   └── api_responses/
│   │       ├── parsed/
│   │       └── raw/
├── reports/
│   └── {YYYYMMDD}_{HHMMSS}_{topic_slug}/
│       ├── cycle_{n}_report.md
│       ├── final_report.md
│       └── executive_summary.md
└── analysis/
    └── {YYYYMMDD}_{HHMMSS}_{topic_slug}/
        └── analysis.json
```

---

## Utility Functions

### 1. Generate Cycle Key

**Format:** `{YYYYMMDD}_{HHMMSS}_{topic_slug}`

**Topic Slug Rules:**
- Lowercase
- Spaces → underscores
- Special characters → removed
- Max 50 characters

**Example:**
```
Input: "Berlin Cable Attack Investigation"
Output: "20260305_143022_berlin_cable_attack_investigation"
```

### 2. Create Cycle Directory

```bash
# Create full directory structure for a new cycle
mkdir -p .tmp/osint/evidence/{cycle_key}/_meta
mkdir -p .tmp/osint/evidence/{cycle_key}/websearch/{parsed,raw,logs}
mkdir -p .tmp/osint/evidence/{cycle_key}/recon/{parsed,raw,logs}
mkdir -p .tmp/osint/evidence/{cycle_key}/social/{parsed,raw,logs}
mkdir -p .tmp/osint/evidence/{cycle_key}/geo/{parsed,raw,logs}
mkdir -p .tmp/osint/evidence/{cycle_key}/screenshots
mkdir -p .tmp/osint/evidence/{cycle_key}/downloads
mkdir -p .tmp/osint/evidence/{cycle_key}/api_responses/{parsed,raw}
mkdir -p .tmp/osint/reports/{cycle_key}
mkdir -p .tmp/osint/analysis/{cycle_key}
```

### 3. Initialize Cycle Meta Files

**cycle-definition.json:**
```json
{
  "cycle_id": "uuid",
  "cycle_key": "20260305_143022_topic_slug",
  "topic": "Topic Name",
  "topic_slug": "topic_slug",
  "signal": "optional_signal",
  "goal": "Investigation goal",
  "run_mode": "goal_based",
  "goal_threshold": 70,
  "max_cycles": 5,
  "fixed_cycles": null,
  "created_at": "2026-03-05T14:30:22Z",
  "parent_cycle": null,
  "parameters": {}
}
```

**reasoning.json:**
```json
{
  "cycle_key": "20260305_143022_topic_slug",
  "reasoning_entries": []
}
```

**execution-trace.json:**
```json
{
  "execution_id": "uuid",
  "cycle_key": "20260305_143022_topic_slug",
  "investigation_name": "Investigation Name",
  "started_at": "2026-03-05T14:30:22Z",
  "completed_at": null,
  "total_duration_ms": null,
  "run_mode": "goal_based",
  "tools_executed": [],
  "decisions_logged": [],
  "phases_completed": [],
  "confidence_at_completion": null,
  "final_status": "in_progress"
}
```

---

## Master Log Management

### Initialize New Investigation

When starting a NEW investigation (not a continuation):
```bash
# Update master-log.json with new investigation
```

**master-log.json structure:**
```json
{
  "investigation_id": "uuid",
  "investigation_name": "Berlin Cable Attack Investigation",
  "investigation_slug": "berlin_cable_attack",
  "created_at": "2026-03-05T14:30:22Z",
  "last_updated": "2026-03-05T14:30:22Z",
  "run_mode": "goal_based",
  "goal_threshold": 70,
  "max_cycles": 5,
  "status": "in_progress",
  "cycles": []
}
```

### Add Cycle to Master Log

Append cycle entry to `cycles[]` array in master-log.json:
```json
{
  "cycle_number": 1,
  "cycle_key": "20260305_143022_berlin_cable_attack",
  "topic": "Berlin Cable Attack Investigation",
  "topic_slug": "berlin_cable_attack",
  "signal": "power_grid_sabotage",
  "timestamp": "2026-03-05T14:30:22Z",
  "phases_completed": ["planning", "collection", "processing", "analysis", "dissemination"],
  "status": "in_progress",
  "confidence_score": 78,
  "decision": "continue",
  "reason": "confidence_below_threshold",
  "evidence_path": "evidence/20260305_143022_berlin_cable_attack/",
  "report_path": "reports/20260305_143022_berlin_cable_attack/cycle_1_report.md"
}
```

---

## Logging Functions

### Log Reasoning Entry

Add entry to `reasoning.json`:
```json
{
  "phase": "planning|collection|processing|analysis|dissemination|iteration_decision",
  "timestamp": "ISO8601",
  "thought": "What the model is thinking",
  "decision": "What was decided",
  "models_considered": ["Alternative approaches considered"],
  "alternatives_rejected": ["Why alternatives were not chosen"]
}
```

### Log Tool Execution

Add entry to `execution-trace.json` under `tools_executed`:
```json
{
  "tool": "osint-websearch",
  "subagent": true,
  "invoked_at": "ISO8601",
  "completed_at": "ISO8601",
  "duration_ms": 35000,
  "query": "search query",
  "engine": "duckduckgo",
  "results_count": 15,
  "status": "success",
  "evidence_path": "websearch/parsed/filename.json"
}
```

### Log Decision

Add entry to `execution-trace.json` under `decisions_logged`:
```json
{
  "timestamp": "ISO8601",
  "decision": "Description of decision",
  "reasoning": "Why this decision was made",
  "phase": "planning"
}
```

---

## Update Functions

### Update Cycle Status

Update `status` and related fields in:
1. `_meta/cycle-definition.json`
2. `_meta/execution-trace.json`
3. `master-log.json`

### Complete Cycle

When a cycle ends:
```json
// In execution-trace.json
{
  "completed_at": "ISO8601",
  "total_duration_ms": 500000,
  "phases_completed": ["planning", "collection", "processing", "analysis", "dissemination"],
  "confidence_at_completion": 78,
  "final_status": "in_progress|complete|partial"
}
```

---

## Quick Reference

| Action | File | Field |
|--------|------|-------|
| Start new cycle | `evidence/{cycle_key}/_meta/` | Initialize all 3 meta files |
| Log thought | `_meta/reasoning.json` | `reasoning_entries[]` |
| Log tool call | `_meta/execution-trace.json` | `tools_executed[]` |
| Log decision | `_meta/execution-trace.json` | `decisions_logged[]` |
| Update confidence | `_meta/execution-trace.json` | `confidence_at_completion` |
| Complete cycle | `master-log.json` | Add to `cycles[]` |

---

## File Naming Conventions

| Type | Format | Example |
|------|--------|---------|
| Cycle folder | `{YYYYMMDD}_{HHMMSS}_{topic_slug}` | `20260305_143022_berlin_cable_attack` |
| Websearch parsed | `{YYYYMMDD}_{HHMMSS}_{engine}_{query_hash}.json` | `20260305_143030_ddgo_vulkan.json` |
| Websearch raw | Same as above but `.raw` | `20260305_143030_ddgo_vulkan.raw` |
| Execution log | `{YYYYMMDD}_{HHMMSS}_{tool}_{query_hash}_log.json` | `20260305_143030_websearch_vulkan_log.json` |
| Report | `cycle_{n}_report.md` | `cycle_1_report.md` |
| Screenshot | `{YYYYMMDD}_{HHMMSS}_{source}.png` | `20260305_143022_bbc_article.png` |

---

## Migration from Old Structure

To migrate existing `cycle_1`, `cycle_2` folders:

1. Read existing `cycle-log.json`
2. Extract cycle information
3. Create new datetime-prefixed folder
4. Move files to new structure
5. Update references in master-log.json

**Note:** This is optional - old structure is still supported.
