# SOP: OSINT Investigation Cycle - Full 7 Cycle Process

## Purpose
This SOP describes the complete OSINT investigation cycle process from planning to final reporting.

## Overview

| Element | Value |
|---------|-------|
| **SOP ID** | OSINT-001 |
| **Version** | 1.0 |
| **Created** | 2026-03-12 |
| **Applies To** | All OSINT investigations |

---

## Investigation Modes

### Mode 1: GOAL-BASED (Default)
```
Run until: confidence >= GOAL_THRESHOLD OR max_cycles reached
- Default threshold: 70%
- Default max cycles: 5
- Stops when threshold met OR max cycles exhausted
```

### Mode 2: CYCLE-BASED
```
Run exactly: FIXED_CYCLES (user-specified)
- Ignores confidence threshold
- Always completes all specified cycles
- Best for: Quick scans, consistent effort reporting
```

---

## 5-Phase OSINT Model

```
┌─────────────────────────────────────────────────────────────────┐
│                    OSINT CYCLE (Iterative)                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌──────────┐    ┌────────────┐    ┌──────────┐              │
│   │ PLANNING │───▶│ COLLECTION │───▶│PROCESSING│              │
│   └──────────┘    └────────────┘    └──────────┘              │
│        ▲                                       │                │
│        │              ┌────────────┐           ▼                │
│        │              │ ITERATION  │    ┌──────────┐           │
│        └──────────────│  (if goal  │◀───│ ANALYSIS │           │
│                       │ not met)   │    └──────────┘           │
│                       └────────────┘           │                │
│                                                 ▼                │
│                                         ┌──────────────┐        │
│                                         │DISSEMINATION │        │
│                                         │   (Report)   │        │
│                                         └──────────────┘        │
└─────────────────────────────────────────────────────────────────┘
```

---

## Step-by-Step Procedure

### Phase 1: PLANNING

1. **Define Investigation Target**
   - Parse target (person, organization, domain, topic)
   - Identify key research questions

2. **Set Parameters**
   - GOAL_THRESHOLD (default: 70%)
   - MAX_CYCLES (default: 5)
   - FIXED_CYCLES (for cycle-based mode)
   - Run mode (goal_based or cycle_based)

3. **Create Investigation Structure**
   ```bash
   mkdir -p .tmp/osint/investigations/{YYYYMMDD}_{HHMMSS}_{slug}/
   mkdir -p .tmp/osint/investigations/{key}/_meta
   mkdir -p .tmp/osint/investigations/{key}/raw_data/{websearch,social,recon,geo}/{logs,parsed,raw}
   mkdir -p .tmp/osint/investigations/{key}/captures/screenshots
   mkdir -p .tmp/osint/investigations/{key}/reports
   ```

4. **Generate Cycle Key**
   - Format: `{YYYYMMDD}_{HHMMSS}_{topic_slug}`
   - Example: `20260312_120000_koos_party`

5. **Create Meta Files**
   - `_meta/cycle-definition.json`
   - `_meta/reasoning.json`
   - `_meta/execution-trace.json`

---

### Phase 2: COLLECTION

**Launch subagents in parallel:**

| Subagent | Purpose | When Needed |
|----------|---------|-------------|
| `osint-websearch` | OSINT web search | Always (primary) |
| `osint-social` | Social media research | Person investigations |
| `osint-recon` | Domain/IP research | Technical infra |
| `osint-geo` | Location intelligence | Address/location relevant |
| `osint-capture` | Screenshot evidence | Visual proof needed |

**Collection Priorities:**
1. Primary sources (official records, government databases)
2. News media (reliable outlets)
3. Watchdog organizations
4. Social media
5. Target self-reported data

---

### Phase 3: PROCESSING

1. **Review all collected files**
   - Check `.tmp/osint/evidence/{cycle_key}/`

2. **Deduplicate information**
   - Remove duplicate findings
   - Consolidate similar data

3. **Categorize by source type**
   - Official / Media / Watchdog / Target / Social

4. **Extract key data points**
   - Create structured summaries

5. **Flag incomplete/conflicting info**
   - Note gaps for next cycle

---

### Phase 4: ANALYSIS

1. **Cross-reference findings**
   - Verify across multiple sources
   - Identify patterns and connections

2. **Assess reliability**
   - Rate each source (A-F)
   - Weight evidence accordingly

3. **Calculate confidence score**
   ```
   confidence = (verified_sources / total_sources) * 0.4
              + (data_freshness_score) * 0.3
              + (source_diversity) * 0.3
   ```

4. **Identify gaps**
   - List missing information
   - Plan next cycle collection

---

### Phase 5: DISSEMINATION

1. **Generate Report**
   - Use `osint-reporter` or manual markdown
   - Include all required sections

2. **Save to:**
   ```
   .tmp/osint/investigations/{cycle_key}/reports/cycle_{n}_report.md
   ```

3. **Always generate report** - Even if goals not met

---

## Iteration Decision

### GOAL-BASED MODE:
```
IF confidence >= GOAL_THRESHOLD:
    → STOP (status: complete)
ELSE IF cycle_count >= MAX_CYCLES:
    → STOP (status: max_cycles)
ELSE:
    → CONTINUE (next cycle)
```

### CYCLE-BASED MODE:
```
IF cycle_count >= FIXED_CYCLES:
    → STOP (status: cycle_limit_reached)
ELSE:
    → CONTINUE (next cycle)
```

---

## Evidence Storage Structure

```
.tmp/osint/
├── investigations/
│   └── {YYYYMMDD}_{HHMMSS}_{topic_slug}/
│       ├── _meta/
│       │   ├── cycle-definition.json
│       │   ├── reasoning.json
│       │   └── execution-trace.json
│       ├── raw_data/
│       │   ├── websearch/{logs,parsed,raw}/
│       │   ├── social/{logs,parsed,raw}/
│       │   ├── recon/{logs,parsed,raw}/
│       │   └── geo/{logs,parsed,raw}/
│       ├── captures/screenshots/
│       └── reports/
│           └── cycle_{n}_report.md
├── master-log.json
└── daily/{YYYY-MM-DD}.json
```

---

## Required Report Sections

1. **Header** - Topic, Cycle Key, Date, Confidence
2. **Executive Summary** - Key findings, assessment
3. **Findings** - Each with source, reliability, date
4. **Source Links Table** - All URLs with ratings
5. **Confidence Assessment** - Breakdown by factor
6. **Reasoning Log Summary** - Model decisions
7. **Execution Trace** - Tools used, timestamps
8. **Evidence List** - All saved file paths

---

## Quality Checklist

- [ ] Investigation structure created
- [ ] All meta files initialized
- [ ] Collection covers all priority sources
- [ ] Data deduplicated and categorized
- [ ] Findings verified from multiple sources
- [ ] Confidence score calculated
- [ ] Report generated (markdown)
- [ ] HTML report generated (for stakeholders)
- [ ] Master log updated
- [ ] Daily log updated

---

## 7-Cycle Investigation Template

### Cycle 1: Foundation
- Broad web searches
- Basic organizational info
- Official registrations

### Cycle 2: Technical
- Domain/WHOIS analysis
- Geo-intelligence
- Address verification

### Cycle 3-4: Deep Dive
- Leadership profiles
- Social media mapping
- Financial analysis

### Cycle 5-6: Network
- Connections mapping
- Election activity
- International links

### Cycle 7: Synthesis
- Final confidence assessment
- Complete organizational profile
- Final report generation

---

## Related SOPs

- **OSINT-RPT-001**: HTML Report Generation
- **OSINT-002**: Evidence Collection
- **OSINT-003**: Master Log Update

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-03-12 | Initial version |

---

## References

- OSINT Skill: `.opencode/skills/osint/SKILL.md`
- HTML Template: `.opencode/skills/osint/templates/html-report-template.html`
- Report Template: `.opencode/skills/osint/templates/report-template.md`
