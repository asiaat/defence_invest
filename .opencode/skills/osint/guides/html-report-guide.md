# HTML Report Template Guide

This guide explains how to use the HTML report template for OSINT investigations.

## When to Use HTML Reports

Use the HTML template when:
- Investigation includes screenshots or images as evidence
- You need a visually appealing report for presentation
- Report will be shared with non-technical stakeholders
- You want embedded galleries and interactive elements

## Quick Start

### 1. Copy Template
```bash
cp .opencode/skills/osint/templates/html-report-template.html \
   .tmp/osint/investigations/{cycle_key}/reports/{report_name}.html
```

### 2. Update Image Paths
All images in the template use relative paths. Make sure to update them:

**FROM:**
```html
<img src="evidence/screenshots/image.png" alt="Description">
```

**TO:**
```html
<img src="../evidence/screenshots/image.png" alt="Description">
```

Use the `replaceAll` function to fix all paths at once.

### 3. Fill in Placeholders

Replace all `{PLACEHOLDER}` values in the template:

| Placeholder | Description | Example |
|-------------|-------------|---------|
| `{TARGET}` | Investigation topic | Narva Rahvavabariik |
| `{LANG}` | Language code | et, en, ru |
| `{DATE}` | Investigation date | 2026-03-11 |
| `{TIME}` | Investigation time | 11:00 |
| `{CYCLE_KEY}` | Cycle identifier | 20260311_110000_narva |
| `{STATUS}` | Status text | Lõppenud, Pooleli |
| `{STATUS_CLASS}` | CSS class for status | status-complete |
| `{CONFIDENCE}` | Confidence % | 85 |
| `{GOAL}` | Investigation goal | Investigate Telegram channels |
| `{EXECUTIVE_SUMMARY}` | 1-2 paragraph summary | ... |
| `{KEY_FINDINGS}` | Bullet points with findings | `<ul><li>...</li></ul>` |
| `{ASSESSMENT}` | Assessment summary | Moderate threat level |
| `{DETAILED_FINDINGS}` | Detailed findings section | HTML with sections |
| `{CHANNELS_SOURCES}` | Sources and channels | HTML tables/cards |
| `{EVIDENCE_GALLERY}` | Image gallery | `<div class="gallery">...</div>` |
| `{PERSONS_ORGS}` | Persons and organizations | HTML tables |
| `{SOURCE_LINKS}` | Source links | HTML lists with links |
| `{CONCLUSIONS}` | Conclusions section | HTML paragraphs |
| `{EVIDENCE_PATH}` | Evidence directory path | `.tmp/osint/investigations/20260311...` |
| `{EVIDENCE_LIST}` | List of evidence files | HTML table |

## Image Gallery Example

```html
<div class="gallery">
    <div class="gallery-item">
        <img src="../evidence/screenshots/separatist_flags.png" alt="Separtistlikud lipud">
        <div class="caption">Roheline-must-valge trikoljoor</div>
    </div>
    <div class="gallery-item">
        <img src="../evidence/screenshots/military_insignia.png" alt="Militaarsed sümbolid">
        <div class="caption">Relvajõudude auastmemärgid</div>
    </div>
</div>
```

## Channel Card Example

```html
<div class="channel-list">
    <div class="channel-card">
        <div class="handle">@channel_name</div>
        <div class="name">Channel Name</div>
        <div class="subscribers">1,234</div>
        <div class="description">Description text</div>
    </div>
</div>
```

## Status Classes

| Status | Class | Color |
|--------|-------|-------|
| Complete | `status-complete` | Green |
| In Progress | `status-in-progress` | Yellow |
| Partial | `status-partial` | Blue |

## Color Boxes

```html
<div class="info-box">Information message</div>
<div class="warning-box">Warning message</div>
<div class="danger-box">Danger/critical message</div>
<div class="success-box">Success message</div>
```

## Complete Example

See the actual report for a complete example:
```
.tmp/osint/investigations/20260311_110000_narva_separatism/reports/narva_separatism_report.html
```

## Tips

1. **Always verify paths**: Check that image paths are correct before sharing
2. **Keep it simple**: Don't overcomplicate - basic HTML is fine
3. **Test locally**: Open in browser to verify before sharing
4. **Mobile friendly**: Template is responsive by default

---

*Last updated: 2026-03-11*
