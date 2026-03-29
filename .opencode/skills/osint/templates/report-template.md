# OSINT Investigation: {TARGET}

**Target**: {target_name}
**Date**: {YYYY-MM-DD}
**Confidence**: {XX}%
**Cycle**: {N}
**Signal**: {signal_slug}

---

## Executive Summary

{1-2 paragraph overview of findings}

### Key Findings
- Finding 1
- Finding 2
- Finding 3

### Confidence Assessment
- Overall Confidence: {XX}%
- Goal Status: {Met / Not Met}

---

## 1. Introduction

### Background
{Why this investigation was conducted}

### Scope
{What was investigated}

### Methodology
{OSINT 5-phase approach used}

---

## 2. Findings

### Finding 2.1: {Title}
**Source**: {source type} ([View Source]({url}))
**Reliability**: {A-F rating}
**Date**: {date}
**Confidence**: {XX}%

**Description**:
{detailed description}

**Evidence**:
- [Parsed Data](investigations/{cycle_key}/raw_data/websearch/parsed/file.json)
- [Raw Response](investigations/{cycle_key}/raw_data/websearch/raw/file.raw)
- [Execution Log](investigations/{cycle_key}/raw_data/websearch/logs/file_log.json)

**Source Links**:
- [1] [Source Name](URL) - Accessed: {date}

---

## 3. Analysis

### Pattern Analysis
{Identified patterns and connections}

### Gap Analysis
{Uncovered gaps requiring further investigation}

---

## 4. Confidence Assessment

### Breakdown
- Verification: {XX}%
- Freshness: {XX}%
- Diversity: {XX}%

### Overall: {XX}%

---

## 5. Source Links

| # | Source | URL | Access Date |
|---|--------|-----|-------------|
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 6. Evidence & Logs

| Type | Path |
|------|------|
| Report | `.tmp/osint/investigations/{cycle_key}/reports/cycle_{n}_report.md` |
| Meta | `.tmp/osint/investigations/{cycle_key}/_meta/` |
| Web Search | `.tmp/osint/investigations/{cycle_key}/raw_data/websearch/` |
| Screenshots | `.tmp/osint/investigations/{cycle_key}/captures/screenshots/` |
| Master Log | `.tmp/osint/master-log.json` |
| Daily Log | `.tmp/osint/daily/{YYYY-MM-DD}.json` |

---

## Conclusion

{Summary and recommendations}

---

*Investigation ID: {uuid}*
*Evidence saved to: .tmp/osint/investigations/{cycle_key}/*
*Signal: {signal_slug}*
