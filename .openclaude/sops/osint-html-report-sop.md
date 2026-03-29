# SOP: OSINT HTML Report Generation

## Purpose
This SOP describes how to generate professional HTML reports from OSINT investigations.

## Overview

| Element | Value |
|---------|-------|
| **SOP ID** | OSINT-RPT-001 |
| **Version** | 1.0 |
| **Created** | 2026-03-12 |
| **Category** | Reporting |

---

## When to Use This SOP

- After completing any OSINT investigation cycle
- When generating final reports for stakeholders
- When visual evidence needs to be presented professionally

---

## Prerequisites

1. Investigation data saved to `.tmp/osint/investigations/{cycle_key}/`
2. All evidence files organized in proper structure
3. HTML template loaded or available at `.opencode/skills/osint/templates/html-report-template.html`

---

## Step-by-Step Procedure

### Step 1: Prepare Report Data

Collect the following information:

```
- TARGET: Investigation topic
- DATE: YYYY-MM-DD
- TIME: HH:MM UTC
- CYCLE_KEY: {YYYYMMDD}_{HHMMSS}_{topic_slug}
- STATUS: COMPLETE | IN_PROGRESS | PARTIAL
- CONFIDENCE: 0-100%
- GOAL: Investigation objective
- EXECUTIVE_SUMMARY: Key findings summary
- KEY_FINDINGS: Array of main findings
- ASSESSMENT: Overall assessment
- EVIDENCE_PATH: Path to evidence directory
```

### Step 2: Select Template

Use the HTML template at:
```
.opencode/skills/osint/templates/html-report-template.html
```

### Step 3: Fill Template Placeholders

Replace all `{PLACEHOLDER}` tags in the template:

| Placeholder | Description |
|-------------|-------------|
| `{TARGET}` | Investigation topic |
| `{DATE}` | Report date (YYYY-MM-DD) |
| `{TIME}` | Time (HH:MM UTC) |
| `{CYCLE_KEY}` | Unique cycle identifier |
| `{STATUS}` | Investigation status |
| `{STATUS_CLASS}` | CSS class for status badge |
| `{CONFIDENCE}` | Confidence score (0-100) |
| `{GOAL}` | Investigation goal |
| `{EXECUTIVE_SUMMARY}` | Summary of findings |
| `{KEY_FINDINGS}` | Main findings (HTML) |
| `{ASSESSMENT}` | Overall assessment |
| `{DETAILED_FINDINGS}` | Detailed findings (HTML) |
| `{CHANNELS_SOURCES}` | Sources and channels (HTML) |
| `{PERSONS_ORGS}` | Persons and organizations (HTML) |
| `{SOURCE_LINKS}` | Source links table (HTML) |
| `{CONCLUSIONS}` | Conclusions section |
| `{EVIDENCE_PATH}` | Path to evidence files |
| `{EVIDENCE_LIST}` | List of saved files |

### Step 4: Add Custom Sections

Include these standard sections:

1. **Key Metrics** - Numbers and statistics
2. **Leadership Details** - Person cards with status
3. **Locations** - Addresses with maps (if applicable)
4. **Financial Data** - Tables with figures
5. **Connections** - Network diagrams or lists
6. **Social Media** - Platform presence
7. **Source Quality Matrix** - Reliability ratings

### Step 5: Save Report

Save to:
```
.tmp/osint/investigations/{cycle_key}/reports/{name}_report.html
```

---

## HTML Template Structure

```html
<!DOCTYPE html>
<html lang="et">
<head>
    <meta charset="UTF-8">
    <title>OSINT Aruanne: {TARGET}</title>
    <style>
        /* CSS styles */
    </style>
</head>
<body>
    <header>
        <!-- Meta info -->
    </header>
    <div class="container">
        <!-- Sections -->
    </div>
    <footer>
        <!-- Footer -->
    </footer>
</body>
</html>
```

---

## CSS Classes Reference

| Class | Use For |
|-------|---------|
| `.section` | Main content sections |
| `.info-box` | General information |
| `.warning-box` | Warnings, cautions |
| `.danger-box` | Critical alerts |
| `.success-box` | Confirmations |
| `.finding-card` | Individual findings |
| `.key-metric` | Metric displays |
| `.leadership-card` | Person profiles |
| `.confidence-bar` | Confidence visualization |
| `.status-badge` | Status indicators |

---

## Color Scheme

| Element | Color |
|---------|-------|
| Primary | #1a1a2e (dark blue) |
| Secondary | #16213e (navy) |
| Accent | #667eea (purple) |
| Warning | #ffc107 (yellow) |
| Danger | #dc3545 (red) |
| Success | #28a745 (green) |

---

## Example: Creating a Finding Card

```html
<div class="finding-card">
    <h4>🏢 Headquarters Location</h4>
    <p><strong>Address:</strong> Päevalille tn 4-82, Tallinn</p>
    <p><strong>Type:</strong> Residential building</p>
</div>
```

---

## Example: Creating Leadership Card

```html
<div class="leadership-card in-prison">
    <h4>Aivo Peterson</h4>
    <p><strong>Role:</strong> Former Chairman</p>
    <p><strong>Status:</strong> Convicted - 14 years</p>
</div>

<div class="leadership-card in-russia">
    <h4>Oleg Ivanov</h4>
    <p><strong>Status:</strong> Living in Russia</p>
</div>
```

---

## Example: Creating Leadership Card with Cyrillic

```html
<div class="leadership-card in-prison">
    <h4>Айво Петерсон (Aivo Peterson)</h4>
    <p><strong>Role:</strong> Former Chairman / Бывший председатель</p>
    <p><strong>Status:</strong> Convicted - 14 years / Осужден - 14 лет</p>
</div>

<div class="leadership-card in-russia">
    <h4>Олег Иванов (Oleg Ivanov)</h4>
    <p><strong>Status:</strong> Living in Russia / Проживает в России</p>
</div>
```

---

## Example: Leadership Table with Cyrillic Names

```html
<table>
    <tr><th>Position</th><th>Name (EN)</th><th>Name (RU)</th><th>Status</th></tr>
    <tr>
        <td>Co-chairman</td>
        <td>Eduard Fedotov</td>
        <td class="cyrillic">Эдуард Федотов</td>
        <td>Active</td>
    </tr>
    <tr>
        <td>Board Member</td>
        <td>Julia Smoli</td>
        <td class="cyrillic">Юлия Смоли</td>
        <td>Active</td>
    </tr>
</table>
```

### Cyrillic CSS Class

```css
.cyrillic {
    font-family: 'Times New Roman', serif;
    font-size: 1.1em;
}
```

---

## Example: Geo-Intelligence with POIs

```html
<div class="location-grid">
    <div class="location-card">
        <div class="header">
            <h4>🏢 Tallinn HQ</h4>
        </div>
        <div class="body">
            <p><strong>Address:</strong> Päevalille tn 4-82</p>
            <p><strong>Coordinates:</strong> 59.4329°N, 24.7612°E</p>
            <p><strong>District:</strong> Haabersti</p>
            
            <h5>📍 Nearby POIs:</h5>
            <ul class="poi-list">
                <li><span>T1 Mall</span><span class="poi-distance">~1.2 km</span></li>
                <li><span>Ülemiste Center</span><span class="poi-distance">~2.5 km</span></li>
            </ul>
        </div>
    </div>
</div>
```

### Location Card CSS

```css
.location-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
}

.location-card {
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.location-card .header {
    background: #1a1a2e;
    color: white;
    padding: 15px;
}

.poi-list li {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid #eee;
}

.poi-distance { color: #666; font-size: 0.9em; }
```

---

## Example: Map Placeholder

```html
<div class="map-container">
    <div class="map-placeholder">
        <div style="text-align:center;">
            <p style="font-size:3em;">📍</p>
            <p><strong>Tallinn HQ Location</strong></p>
            <p class="cyrillic">Таллинн, Хааберсти, Пяэвилле 4</p>
            <p>59.4329°N, 24.7612°E</p>
        </div>
    </div>
</div>
```

### Map Placeholder CSS

```css
.map-placeholder {
    background: linear-gradient(135deg, #e9ecef 0%, #dee2e6 100%);
    border-radius: 8px;
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #6c757d;
}
```

---

## Confidence Bar

```html
<div class="confidence-bar">
    <div class="confidence-fill" style="width: 93%"></div>
</div>
<p><strong>Kokku:</strong> 93%</p>
```

---

## Quality Checklist

Before finalizing the report:

- [ ] All placeholders replaced
- [ ] No broken links
- [ ] All images have captions
- [ ] Tables properly formatted
- [ ] Confidence score displayed
- [ ] Evidence paths listed
- [ ] Status badge correct color
- [ ] Footer has generation date
- [ ] Cyrillic names added for Russian/Eastern European targets
- [ ] Geo-intelligence included with coordinates
- [ ] Nearby POIs listed for locations
- [ ] Map placeholders or links added

---

## Related SOPs

- **OSINT-001**: OSINT Investigation Cycle
- **OSINT-002**: Evidence Collection & Storage
- **OSINT-003**: Master Log Update

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-03-12 | OSINT Agent | Initial version |

---

## References

- HTML Template: `.opencode/skills/osint/templates/html-report-template.html`
- Report Template: `.opencode/skills/osint/templates/report-template.md`
