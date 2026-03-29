# OSINT Skill Navigation

**Purpose**: Open Source Intelligence investigations using 5-phase methodology with full traceability

---

## Structure

```
osint/
├── navigation.md              # This file
├── SKILL.md                  # OSINT SOPs and procedures
├── templates/
│   ├── report-template.md    # Markdown report template
│   ├── html-report-template.html  # HTML report template (visual reports)
│   └── (legacy templates)
└── guides/
    ├── dorks.md             # OSINT dorks reference
    ├── confidence.md        # Confidence calculation guide
    └── html-report-guide.md # HTML report template guide
```

---

## Quick Routes

| Task | Path |
|------|------|
| **Quick start** | `SKILL.md` (Folder Structure section) |
| **Create investigation** | `SKILL.md` (SOP 1: Create Investigation Structure) |
| **Daily logging** | `SKILL.md` (SOP 2: Daily Logging) |
| **Meta files** | `SKILL.md` (SOP 4: Meta Files) |
| **Report format** | `SKILL.md` (SOP 5: Report Generation) |
| **HTML report** | `templates/html-report-template.html` |
| **Iteration decision** | `SKILL.md` (SOP 6: Iteration Decision) |
| **Confidence calc** | `SKILL.md` (SOP 7: Confidence Calculation) |
| **Dorks reference** | `guides/dorks.md` |
| **HTML report guide** | `guides/html-report-guide.md` |

---

## By Purpose

**Running OSINT**:
- Quick start → `SKILL.md` (Folder Structure)
- Create investigation → `SKILL.md` SOP 1

**Investigation**:
- Daily logging → `SKILL.md` SOP 2
- Confidence calculation → `SKILL.md` SOP 7 + `guides/confidence.md`

**Reporting**:
- Report template → `SKILL.md` SOP 5
- Markdown template → `templates/report-template.md`
- **HTML template** → `templates/html-report-template.html` (visual with images)

**Research**:
- Dorks → `guides/dorks.md`

---

## Folder Structure

```
.tmp/osint/
├── investigations/                    # All investigation cycles
│   └── {YYYYMMDD}_{HHMMSS}_{signal}/ # datetime + slugified signal
│       ├── _meta/                    # cycle-definition, reasoning, execution-trace
│       ├── raw_data/                 # websearch, social, recon, geo, downloads
│       │   ├── websearch/{logs,parsed,raw}/
│       │   ├── social/{logs,parsed,raw}/
│       │   ├── recon/{logs,parsed,raw}/
│       │   ├── geo/{logs,parsed,raw}/
│       │   └── downloads/
│       ├── captures/                 # screenshots, recordings
│       ├── analytics/                # analysis outputs
│       └── reports/                  # cycle_N_report.md
├── master-log.json                   # Master index
└── daily/                           # Daily log files
    └── {YYYY-MM-DD}.json
```

---

## Evidence Locations (NEW)

| Type | Path |
|------|------|
| Master log | `.tmp/osint/master-log.json` |
| Daily logs | `.tmp/osint/daily/{YYYY-MM-DD}.json` |
| Investigation | `.tmp/osint/investigations/{datetime}_{signal}/` |
| Meta files | `.tmp/osint/investigations/{cycle_key}/_meta/` |
| Web Search | `.tmp/osint/investigations/{cycle_key}/raw_data/websearch/` |
| Recon | `.tmp/osint/investigations/{cycle_key}/raw_data/recon/` |
| Social | `.tmp/osint/investigations/{cycle_key}/raw_data/social/` |
| Geo | `.tmp/osint/investigations/{cycle_key}/raw_data/geo/` |
| Screenshots | `.tmp/osint/investigations/{cycle_key}/captures/screenshots/` |
| Reports | `.tmp/osint/investigations/{cycle_key}/reports/` |
