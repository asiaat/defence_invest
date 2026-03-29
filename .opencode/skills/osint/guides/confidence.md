# Confidence Calculation Guide

## Overview

The OSINT confidence score provides a quantifiable measure of how reliable and complete your investigation findings are.

---

## Formula

```
Overall_Confidence = (Verification × 0.4) + (Freshness × 0.3) + (Diversity × 0.3)
```

---

## Components

### 1. Verification (40% weight)

**Formula:**
```
Verification = (findings_verified_by_2plus_sources / total_findings) × 100
```

**Scoring:**
| Verified Sources | Score |
|-----------------|-------|
| 90%+ findings verified | 90-100% |
| 70-89% verified | 70-89% |
| 50-69% verified | 50-69% |
| <50% verified | <50% |

**What counts as verification:**
- Same fact found in 2+ independent sources
- Cross-referenced between news and official records
- Confirmed by both primary and secondary sources

### 2. Freshness (30% weight)

**Formula:**
```
Freshness = average_age_score(all_data)
```

**Scoring by age:**
| Age | Score |
|-----|-------|
| < 1 month | 100% |
| 1-3 months | 80% |
| 3-6 months | 60% |
| 6-12 months | 40% |
| 1-2 years | 20% |
| > 2 years | 10% |

**Example:**
- 3 sources: 1 week old (100%), 2 months old (80%), 4 months old (60%)
- Average: (100 + 80 + 60) / 3 = 80%

### 3. Diversity (30% weight)

**Formula:**
```
Diversity = (unique_source_types / 5) × 100
```

**Source Types (max 5):**
1. Government/Official databases
2. News agencies (Reuters, AP, etc.)
3. Academic/Research
4. Social media
5. User-generated content (forums, blogs)

**Scoring:**
| Types Used | Score |
|------------|-------|
| 5 types | 100% |
| 4 types | 80% |
| 3 types | 60% |
| 2 types | 40% |
| 1 type | 20% |

---

## Example Calculation

### Scenario:
- **Total findings**: 10
- **Verified by 2+ sources**: 7 (70%)
- **Data ages**: 2 weeks (100%), 1 month (80%), 3 sources at 5 months (60%)
- **Source types**: News agency, Wikipedia, government site, academic (4 types)

### Calculation:

```
Verification = 70% × 0.4 = 28%

Freshness = (100 + 80 + 60 + 60 + 60) / 5 = 72%
Freshness contribution = 72% × 0.3 = 21.6%

Diversity = (4 / 5) × 100 = 80%
Diversity contribution = 80% × 0.3 = 24%

Overall = 28 + 21.6 + 24 = 73.6%
```

**Confidence: 74% (rounded)**

---

## Confidence Ratings

| Score | Rating | Interpretation |
|-------|--------|----------------|
| 90-100% | **High** | Excellent - well-verified, current, diverse sources |
| 70-89% | **Moderate** | Good - most findings verified, reasonably current |
| 50-69% | **Low** | Limited - some verification, may be dated |
| <50% | **Insufficient** | Poor - unverified, outdated, or single-source |

---

## Decision Thresholds

| Confidence | Action |
|------------|--------|
| >= 70% | **Complete** - Goal threshold met |
| 50-69% | **Continue** - Need more verification |
| < 50% | **Restart** - Significant gaps |

---

## Improving Confidence

### To increase Verification:
- Find additional sources for key facts
- Cross-reference with official databases
- Verify dates and details independently

### To increase Freshness:
- Search for latest news/articles
- Check for recent updates
- Re-run searches for current data

### To increase Diversity:
- Add academic sources
- Include government/regulatory sources
- Check social media for recent activity
- Look for international coverage

---

## Sources Reliability Ratings

Use these when assessing verification:

| Rating | Source Type | Example |
|--------|-------------|---------|
| **A** | Government/Official | SEC.gov, WHOIS, court records |
| **B** | Major News | Reuters, AP, NYT, BBC |
| **C** | Encyclopedia | Wikipedia (needs verification) |
| **D** | Social Media | Twitter, Reddit (verify elsewhere) |
| **E** | Forums/Blogs | Personal blogs (low reliability) |
| **F** | Unknown | Cannot assess |

**Higher source reliability = better verification score**
