---
name: osint
description: Open Source Intelligence (OSINT) agent using 5-phase methodology. Use for investigating targets, gathering intelligence, and producing structured reports with full traceability.
---

# OSINT Skill - Standard Operating Procedures

## Overview

This skill provides OSINT investigation capabilities using a structured 5-phase methodology with full evidence preservation and traceability.

---

## 5-Phase OSINT Cycle

```
┌─────────────────────────────────────────────────────────────────┐
│  1. PLANNING    →  2. COLLECTION  →  3. PROCESSING            │
│        ↑                                       │                │
│        │              ┌────────────┐           ▼                │
│        │              │ ITERATION  │    4. ANALYSIS             │
│        └──────────────│  (if goal  │◀──────────┘                │
│                       │ not met)   │                             │
│                       └────────────┘           │                │
│                                                 ▼                │
│                                          5. DISSEMINATION      │
│                                             (Report)            │
└─────────────────────────────────────────────────────────────────┘

NOTE: NotebookLM is the PRIMARY tool for source retrieval and analytics
in Phases 2-5. Use for: research, source import, chat analysis,
mind maps, data tables, audio/video briefings.
```

---

## Folder Structure

### Root Level

```
.tmp/osint/
├── investigations/                    # All investigation cycles
├── master-log.json                    # Master index of all investigations
├── cycle-log.json                     # Legacy - use daily logs instead
└── daily/                             # Daily log files (NEW)
    ├── 2026-03-05.json               # {YYYY-MM-DD}.json
    └── ...
```

### Per-Investigation Cycle

```
.tmp/osint/investigations/
└── {YYYYMMDD}_{HHMMSS}_{signal}/    # datetime + slugified signal
    ├── _meta/
    │   ├── cycle-definition.json
    │   ├── reasoning.json
    │   └── execution-trace.json
    ├── raw_data/
    │   ├── notebooklm/              # NOTEBOOKLM PRIMARY TOOL
    │   │   ├── sources/            # Imported sources
    │   │   ├── research/            # Research queries & results
    │   │   ├── chat/               # Chat history & answers
    │   │   └── outputs/            # Generated artifacts
    │   │       ├── audio/          # Audio briefings (.mp3)
    │   │       ├── video/          # Video overviews (.mp4)
    │   │       ├── mind-maps/      # Mind map JSON
    │   │       ├── data-tables/    # CSV exports
    │   │       ├── infographics/   # PNG exports
    │   │       ├── quizzes/        # Quiz JSON/MD
    │   │       └── flashcards/     # Flashcard exports
    │   ├── websearch/
    │   │   ├── logs/
    │   │   ├── parsed/
    │   │   │   └── social/
    │   └── raw/
    │       ├── logs/
    │       ├── parsed/
    │       └── raw/
    │       ├── recon/
    │       ├── geo/
    │       └── downloads/
    ├── captures/
    │   ├── screenshots/
    │   └── recordings/
    ├── analytics/
    │   └── (analysis outputs)
    └── reports/
        └── cycle_{n}_report.md
```
.tmp/osint/investigations/
└── {YYYYMMDD}_{HHMMSS}_{signal}/    # datetime + slugified signal
    ├── _meta/
    │   ├── cycle-definition.json
    │   ├── reasoning.json
    │   └── execution-trace.json
    ├── raw_data/
    │   ├── websearch/
    │   │   ├── logs/
    │   │   ├── parsed/
    │   │   │   ├── social/
    │   └── raw/
    │   ├── logs/
    │   │   ├── parsed/
    │   │   └── raw/
    │   ├── recon/
    │   │   ├── logs/
    │   │   ├── parsed/
    │   │   └── raw/
    │   ├── geo/
    │   │   ├── logs/
    │   │   ├── parsed/
    │   │   └── raw/
    │   └── downloads/
    ├── captures/
    │   ├── screenshots/
    │   └── recordings/
    ├── analytics/
    │   └── (analysis outputs)
    └── reports/
        └── cycle_{n}_report.md
```

### Example:
```
.tmp/osint/investigations/
└── 20260305_143022_power_grid_sabotage/
    ├── _meta/
    │   ├── cycle-definition.json
    │   ├── reasoning.json
    │   └── execution-trace.json
    ├── raw_data/
    │   ├── websearch/
    │   │   ├── logs/
    │   │   ├── parsed/
    │   │   │   └── 20260305_143030_ws_berlin_power.json
    │   │   └── raw/
    │   ├── social/
    │   ├── recon/
    │   ├── geo/
    │   └── downloads/
    ├── captures/
    │   ├── screenshots/
    │   └── recordings/
    ├── analytics/
    └── reports/
        └── cycle_1_report.md
```

---

## SOP 1: Create Investigation Structure

**ALWAYS create this structure at the start of each investigation:**

```bash
# Generate cycle key: {YYYYMMDD}_{HHMMSS}_{slugified_signal}
# Example: 20260305_143022_power_grid_sabotage

CYCLE_KEY="20260305_143022_power_grid_sabotage"

mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/_meta
mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/raw_data/notebooklm/{sources,research,chat,outputs/{audio,video,mind-maps,data-tables,infographics,quizzes,flashcards}}
mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/raw_data/websearch/{logs,parsed,raw}
mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/raw_data/social/{logs,parsed,raw}
mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/raw_data/recon/{logs,parsed,raw}
mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/raw_data/geo/{logs,parsed,raw}
mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/raw_data/downloads
mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/captures/screenshots
mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/captures/recordings
mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/analytics
mkdir -p .tmp/osint/investigations/${CYCLE_KEY}/reports
mkdir -p .tmp/osint/daily
```

**Naming Conventions:**

| Element | Format | Example |
|---------|--------|---------|
| Cycle folder | `{Y}{M}{D}_{H}{M}{S}_{signal}` | `20260305_143022_power_grid_sabotage` |
| Signal | slugified (underscores) | `power_grid_sabotage`, `russian_vigilante_org` |
| Data files | `{Y}{M}{D}_{H}{M}_{tool}_{query_hash}` | `20260305_143022_ws_abc123.json` |

---

## SOP 2: Daily Logging

**Daily log files track all investigations started/completed each day:**

```bash
# Create/update daily log
# File: .tmp/osint/daily/2026-03-05.json
```

**Daily Log Structure:**
```json
{
  "date": "2026-03-05",
  "investigations_started": [
    {
      "cycle_key": "20260305_143022_power_grid_sabotage",
      "topic": "Berlin Power Grid Attack Investigation",
      "signal": "power_grid_sabotage",
      "status": "in_progress"
    }
  ],
  "investigations_completed": [],
  "total_active": 1
}
```

**Master Log Structure** (`.tmp/osint/master-log.json`):
```json
{
  "last_updated": "2026-03-05T14:38:45Z",
  "total_investigations": 5,
  "investigations": [
    {
      "cycle_key": "20260305_143022_power_grid_sabotage",
      "topic": "Berlin Power Grid Attack Investigation",
      "signal": "power_grid_sabotage",
      "created_at": "2026-03-05T14:30:22Z",
      "status": "complete",
      "confidence": 88,
      "path": "investigations/20260305_143022_power_grid_sabotage"
    }
  ]
}
```

---

## SOP 3: Web Search Execution

### Step 1: Execute Search
```bash
# Use websearch tool
```

### Step 2: Save Parsed Results
Save to: `.tmp/osint/investigations/{cycle_key}/raw_data/websearch/parsed/{timestamp}_{tool}_{hash}.json`

```json
{
  "query": "original query",
  "dorks_applied": ["site:github.com", "filetype:pdf"],
  "engine": "websearch",
  "timestamp": "ISO8601",
  "results_count": 20,
  "api_status": "success",
  "results": [
    {"title": "...", "url": "...", "snippet": "...", "source": "..."}
  ]
}
```

### Step 3: Save Raw Response
Save to: `.tmp/osint/investigations/{cycle_key}/raw_data/websearch/raw/{timestamp}_{tool}_{hash}.raw`

### Step 4: Save Execution Log
Save to: `.tmp/osint/investigations/{cycle_key}/raw_data/websearch/logs/{timestamp}_{tool}_{hash}_log.json`

```json
{
  "log_id": "uuid",
  "execution_start": "ISO8601",
  "execution_end": "ISO8601",
  "execution_time_ms": 1234,
  "tool": "websearch",
  "query": "original query",
  "results_count": 20,
  "error": null,
  "evidence_paths": {
    "parsed": "raw_data/websearch/parsed/...",
    "raw": "raw_data/websearch/raw/..."
  }
}
```

---

## SOP 4: Meta Files

**Location:** `.tmp/osint/investigations/{cycle_key}/_meta/`

### 1. cycle-definition.json
```json
{
  "cycle_id": "uuid",
  "cycle_key": "20260305_143022_power_grid_sabotage",
  "topic": "Berlin Power Grid Attack Investigation",
  "signal": "power_grid_sabotage",
  "goal": "Investigate January 2026 Berlin arson attack",
  "run_mode": "goal_based",
  "goal_threshold": 70,
  "max_cycles": 5,
  "created_at": "2026-03-05T14:30:22Z",
  "parameters": {
    "date_range": "2026-01-03 to 2026-01-07",
    "location": "Berlin, Germany",
    "focus": ["perpetrators", "impact", "investigation_status"]
  }
}
```

### 2. reasoning.json
```json
{
  "cycle_key": "20260305_143022_power_grid_sabotage",
  "reasoning_entries": [
    {
      "phase": "planning",
      "timestamp": "2026-03-05T14:30:25Z",
      "thought": "Initial analysis: Need to understand the Berlin power outage incident",
      "decision": "Run websearch for Berlin power attack January 2026",
      "alternatives_rejected": ["Starting with social media - too noisy"]
    }
  ]
}
```

### 3. execution-trace.json
```json
{
  "execution_id": "uuid",
  "cycle_key": "20260305_143022_power_grid_sabotage",
  "started_at": "2026-03-05T14:30:22Z",
  "completed_at": null,
  "run_mode": "goal_based",
  "goal_threshold": 70,
  "tools_executed": [],
  "decisions_logged": [],
  "phases_completed": ["planning"],
  "confidence_at_completion": null,
  "final_status": "in_progress"
}
```

---

## SOP 5: Report Generation

**⚠️ IMPORTANT: Always generate TWO types of reports for each investigation unless otherwise specified:**

### Report Types

| Report Type | Purpose | File Format | Location |
|-------------|---------|-------------|----------|
| **Human Report** | For stakeholders, presentations, human review | HTML | `reports/{name}.html` |
| **Agent Report** | For AI/agent consumption, machine parsing | Markdown (.md) | `reports/{name}_report.md` |

---

### Required Sections (Markdown/Agent Report):

1. **Header** - Topic, Cycle Key, Date, Confidence, Cycle number

2. **Executive Summary**
   - Key findings (3-5 bullet points)
   - Confidence assessment
   - Goal status

3. **Findings** (each with)
   - Title, Source with link, Reliability rating (A-F), Date, Description
   - Evidence paths
   - Source links table

4. **Source Links Table**

5. **Confidence Assessment**
   - Breakdown: verification, freshness, diversity
   - Overall score

6. **Reasoning Log Summary**

7. **Execution Trace Summary**

8. **Evidence & Logs**
   - All paths organized by type

---

### HTML Report (Human Consumption)

For visual reports with embedded images, use the HTML template:

**Location:** `.opencode/skills/osint/templates/html-report-template.html`

**Features:**
- Professional responsive design
- Embedded image galleries
- Color-coded boxes for warnings/dangers
- Tables for data presentation
- Print-friendly styles

**Usage:**
1. Copy template to: `.tmp/osint/investigations/{cycle_key}/reports/{report_name}.html`
2. Update image paths from `evidence/screenshots/` to `../evidence/screenshots/`
3. Replace all `{PLACEHOLDER}` tags with actual data

**Screenshot Guidelines:**
- Always capture screenshots of:
  - Main target pages (Telegram, social media profiles, websites)
  - Key evidence (posts, articles, documents)
  - Statistics pages (TGStat, similar)
  - News articles about the target
- Save to: `captures/screenshots/`
- Name files descriptively: `{date}_{source}_{description}.png`

---

## SOP 6: Iteration Decision

### Dual Mode Operation

**Mode 1: GOAL-BASED (Default)**
- Run until: `confidence >= GOAL_THRESHOLD` OR `max_cycles` reached
- Default: 70% threshold, 5 max cycles

**Mode 2: CYCLE-BASED**
- Run exactly: `FIXED_CYCLES` (user-specified)
- Ignores confidence threshold

### Decision Logic

```
IF run_mode == "cycle_based":
    IF cycle_count < FIXED_CYCLES: → Continue
    ELSE: → STOP (final report)

ELSE (goal_based):
    IF confidence >= GOAL_THRESHOLD: → STOP (complete)
    ELSE IF cycle_count >= MAX_CYCLES: → STOP (partial)
    ELSE: → Continue (next cycle)
```

⚠️ **ALWAYS generate a report**, even if goals are NOT met

---

## SOP 7: Confidence Calculation

```
Overall_Confidence = (Verification × 0.4) + (Freshness × 0.3) + (Diversity × 0.3)

Where:
- Verification = (findings_verified_2plus_sources / total_findings) × 100
- Freshness: <1mo=100%, <3mo=80%, <6mo=60%, <1yr=40%, >1yr=20%
- Diversity: 5+ source types=100%, 4=80%, 3=60%, 2=40%, 1=20%
```

---

## Quick Reference

| Action | Path |
|--------|------|
| Create investigation | `.tmp/osint/investigations/{datetime}_{signal}/` |
| Meta files | `_meta/` |
| Raw data | `raw_data/{type}/` |
| NotebookLM data | `raw_data/notebooklm/` (PRIMARY) |
| Screenshots | `captures/screenshots/` |
| Agent Report (Markdown) | `reports/cycle_{n}_report.md` |
| Human Report (HTML) | `reports/cycle_{n}_report.html` |
| Master index | `.tmp/osint/master-log.json` |
| Daily logs | `.tmp/osint/daily/{YYYY-MM-DD}.json` |

## NotebookLM Integration (PRIMARY TOOL)

NotebookLM is the **default tool** for source retrieval and analytics in OSINT investigations.

### Commands

```bash
# Install (venv already set up)
# ./notebooklm.sh is the wrapper script

# Authenticate (first time)
./notebooklm.sh login

# Deep Research - primary source retrieval
./notebooklm.sh research "target query" --mode deep --wait

# Add Sources (URLs, PDFs, YouTube)
./notebooklm.sh source add "https://..."
./notebooklm.sh source add "https://youtube.com/watch?v=..."

# Web Research with auto-import
./notebooklm.sh source add-research "topic" --sources 5

# Chat with sources
./notebooklm.sh ask "What are key findings?"

# Analytics & Visualization
./notebooklm.sh generate mind-map
./notebooklm.sh generate data-table "compare actors"
./notebooklm.sh generate quiz --difficulty medium

# Stakeholder Briefings
./notebooklm.sh generate audio "executive briefing" --format deep-dive --wait
./notebooklm.sh generate video --style whiteboard --wait

# Download outputs
./notebooklm.sh download audio ./briefing.mp3
./notebooklm.sh download mind-map ./analysis.json

# List/manage notebooks
./notebooklm.sh list
./notebooklm.sh use <notebook_id>
```

See `.opencode/skills/osint/guides/notebooklm.md` for full documentation.

---

## Evidence Checklist

- [ ] cycle-definition.json (`_meta/`)
- [ ] reasoning.json (`_meta/`)
- [ ] execution-trace.json (`_meta/`)
- [ ] NotebookLM sources (`raw_data/notebooklm/sources/`)
- [ ] NotebookLM research results (`raw_data/notebooklm/research/`)
- [ ] NotebookLM chat history (`raw_data/notebooklm/chat/`)
- [ ] NotebookLM outputs (`raw_data/notebooklm/outputs/`)
  - [ ] Audio briefings (`audio/`)
  - [ ] Video overviews (`video/`)
  - [ ] Mind maps (`mind-maps/`)
  - [ ] Data tables (`data-tables/`)
- [ ] Parsed JSON results (`raw_data/*/parsed/`)
- [ ] Raw API response (`raw_data/*/raw/`)
- [ ] Execution logs (`raw_data/*/logs/`)
- [ ] Screenshots (`captures/screenshots/`)
- [ ] Downloads (`raw_data/downloads/`)
- [ ] Agent Report (`reports/cycle_{n}_report.md`) - Markdown format
- [ ] Human Report (`reports/cycle_{n}_report.html`) - HTML with screenshots
- [ ] Master log updated (`.tmp/osint/master-log.json`)
- [ ] Daily log updated (`.tmp/osint/daily/{date}.json`)

---

## OSINT Dorks Quick Reference

| Dork | Use |
|------|-----|
| `site:domain.com` | Search specific site |
| `filetype:pdf` | Find documents |
| `inurl:admin` | Find admin pages |
| `intitle:"index of"` | Find open dirs |
| `after:2025-01-01` | Date filter |

See osint-websearch.md for full dork list.

---

## OSINT Subagent Usage Guide

The OSINT skill includes specialized subagents for different types of investigations. Use this guide to determine which subagents are appropriate for your investigation.

### When to Use Each Subagent / Tool

#### `NotebookLM` (PRIMARY - ALWAYS USE FIRST)

**Use when:** You need to investigate any target - this is the **default first tool** for all OSINT work.

**Capabilities:**
- Deep research on any topic with auto-import
- Source import (URLs, PDFs, YouTube, Google Drive)
- Chat with sources for analysis
- Mind maps, data tables, quizzes
- Audio/video briefings

**Why use first:**
- Faster than manual searching
- Comprehensive source import
- Built-in AI analysis
- Multiple output formats

**Example workflow:**
```bash
# 1. Start with research (primary source retrieval)
notebooklm research "target name" --mode deep --wait

# 2. Chat with sources
notebooklm ask "What are key findings?"

# 3. Generate analytics
notebooklm generate mind-map

# 4. Create stakeholder briefing
notebooklm generate audio "executive summary" --wait
```

**When to supplement:**
- When NotebookLM can't access specific sources (use websearch)
- When you need specialized social media analysis (use osint-social)
- When you need technical infrastructure data (use osint-recon)

**How to use:** Use NotebookLM CLI commands directly (not a subagent)

---

#### `osint-websearch` (Secondary - Backfill when NotebookLM insufficient)

**Investigation types:**
- Organization/entity research
- Finding news articles and reports
- Searching for publicly available documents
- General OSINT data gathering
- Dork-based searches that NotebookLM doesn't support

**Example queries:**
- "What is t.me/narvskaja?"
- "Narva People's Republic Telegram"
- "NarvaNews Estonia disinformation"

**How to use:** Invoke as Task with `subagent_type: "osint-websearch"`

---

#### `osint-social` (Optional - Social Media Investigation)

**Use when:** You need to investigate an individual's or organization's social media presence across multiple platforms. NotebookLM may not have access to all social media data.

**Investigation types:**
- Person-focused investigations (finding social media profiles)
- Social footprint analysis
- Username cross-referencing
- Social media activity patterns

**When NOT needed:**
- When investigating organizations, not individuals
- When only web/news sources are relevant

**Example:**
```bash
Task(subagent_type: "osint-social", prompt: "Find social media profiles for Sergei Stepanov")
```

---

#### `osint-recon` (Optional - Technical Reconnaissance)

**Use when:** You need to investigate technical infrastructure (domains, IP addresses, DNS).

**Investigation types:**
- Domain registration (WHOIS)
- DNS record analysis
- Subdomain enumeration
- IP geolocation and ASN information

**When NOT needed:**
- When investigating social/political organizations
- When web search already covers domain information

---

#### `osint-geo` (Optional - Location Intelligence)

**Use when:** You need location-based intelligence (addresses, coordinates, POIs, maps).

**Investigation types:**
- Address verification and geocoding
- Point of interest (POI) analysis
- Map/satellite imagery capture

**When NOT needed:**
- When addresses/locations are not part of the investigation
- When investigating online-only entities

---

#### `osint-capture` (Optional - Evidence Collection)

**Use when:** You need to capture screenshots, archive web pages, or collect visual evidence.

**Investigation types:**
- Capturing screenshots as evidence
- Archiving pages to Wayback Machine
- Downloading images/documents

**When NOT needed:**
- When web search results alone are sufficient
- When screenshots are not required for evidence

---

#### `osint-analyst` (Optional - Advanced Analysis)

**Use when:** You need complex pattern analysis, gap analysis, or confidence calculation.

**Investigation types:**
- Multi-source correlation
- Pattern detection across datasets
- Complex confidence scoring

**When NOT needed:**
- When investigation is straightforward with clear findings
- When manual analysis is sufficient

---

#### `osint-reporter` (Optional - Report Generation)

**Use when:** You need professional, formatted intelligence reports.

**Investigation types:**
- Executive summary generation
- Structured intelligence reports
- Evidence indexing

**When NOT needed:**
- When markdown reports are sufficient
- When quick findings are adequate

---

### Subagent Selection Decision Tree

```
START: Use NotebookLM FIRST for all investigations

NotebookLM handles:
- Deep research with auto-import
- Source chat & Q&A
- Mind maps, data tables
- Audio/video briefings
- Quiz/flashcard generation

If NotebookLM insufficient, then consider:

Is target an individual?
├─ YES → Consider osint-social
└─ NO → Continue

Does investigation need domain/IP data?
├─ YES → Consider osint-recon
└─ NO → Continue

Does investigation need location data?
├─ YES → Consider osint-geo
└─ NO → Continue

Do you need screenshots/evidence?
├─ YES → Consider osint-capture
└─ NO → Continue

Is complex analysis needed?
├─ YES → Consider osint-analyst
└─ NO → Continue

Do you need formal reporting?
├─ YES → Consider osint-reporter
└─ NO → Manual reporting is fine

Default: NotebookLM + websearch backup
```

---

### NARVSKAJA Investigation Example

**For the t.me/narvskaja investigation:**

| Subagent | Used? | Reason |
|----------|-------|--------|
| osint-websearch | ✅ YES | Found all information needed |
| osint-social | ❌ NO | Not investigating specific individuals |
| osint-recon | ❌ NO | No domain/IP technical investigation needed |
| osint-geo | ❌ NO | Location data not relevant to goals |
| osint-capture | ❌ NO | Screenshots not required for this cycle |
| osint-analyst | ❌ NO | Analysis was straightforward |
| osint-reporter | ❌ NO | Manual report was sufficient |

**Result:** Investigation completed successfully using only osint-websearch. Other subagents are available for more complex investigations.
