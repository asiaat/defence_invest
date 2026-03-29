# OSINT SOPs Index

This directory contains Standard Operating Procedures for OSINT investigations.

## Available SOPs

| ID | Name | Description |
|----|------|-------------|
| OSINT-001 | Investigation Cycle | Complete 7-cycle investigation process |
| OSINT-RPT-001 | HTML Report Generation | Creating professional HTML reports |
| OSINT-003 | Evidence Management | Evidence storage and logging |

---

## Quick Reference

### Start Investigation
```bash
# Create folder structure
mkdir -p .tmp/osint/investigations/{YYYYMMDD}_{HHMMSS}_{slug}/
mkdir -p .tmp/osint/investigations/{key}/{_meta,raw_data,reports,captures}
```

### Run Mode
```
GOAL-BASED: Run until confidence >= threshold OR max_cycles
CYCLE-BASED: Run exactly N cycles regardless of confidence
```

### 5-Phase Process
```
1. PLANNING     - Define target, set parameters
2. COLLECTION   - Gather from sources
3. PROCESSING   - Organize, deduplicate
4. ANALYSIS     - Cross-reference, score confidence
5. DISSEMINATION - Generate report
```

---

## File Structure

```
.openclaude/
└── sops/
    ├── osint-investigation-cycle-sop.md      # Main investigation SOP
    ├── osint-html-report-sop.md              # Report generation SOP
    ├── osint-evidence-management-sop.md      # Evidence/logging SOP
    └── sops-index.md                          # This file
```

---

## Templates

See `.opencode/skills/osint/templates/`:

- `html-report-template.html` - Professional HTML report
- `report-template.md` - Markdown report template
- `cycle-log.json` - Daily log template
- `evidence-manifest.json` - Evidence checklist

---

## Related

- OSINT Skill: `.opencode/skills/osint/SKILL.md`
- Investigations: `.tmp/osint/investigations/`
- Master Log: `.tmp/osint/master-log.json`

---

## Version

1.0 - 2026-03-12
