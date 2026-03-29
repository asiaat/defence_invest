# OSINT Dorks Reference Guide

## Google Dorks

| Dork | Description | Example |
|------|-------------|---------|
| `site:` | Search within specific domain | `site:github.com vulnerability` |
| `filetype:` | Search for file types | `filetype:pdf "security report"` |
| `inurl:` | Word in URL | `inurl:admin login` |
| `intitle:` | Word in title | `intitle:"index of" config` |
| `intext:` | Word in page text | `intext:"password" filetype:txt` |
| `ext:` | File extension | `ext:env DB_PASSWORD` |
| `inanchor:` | Word in anchor text | `inanchor:"login"` |
| `after:` | After date | `vulnerability after:2025-01-01` |
| `before:` | Before date | `CVE before:2024-12-31` |
| `-` | Exclude term | `security -marketing` |
| `"exact phrase"` | Exact match | `"API key" exposure` |
| `*` | Wildcard | `CEO * company` |
| `OR` | Boolean OR | `site:pastebin.com OR site:github.com` |
| `define:` | Definition | `define:phishing` |
| `related:` | Related sites | `related:example.com` |

---

## OSINT-Specific Dorks

### Credential/Leak Search

| Query | Use Case |
|-------|----------|
| `filetype:env OR filetype:ini "password"` | Exposed credentials |
| `filetype:log "password" OR "passwd"` | Password logs |
| `"API_KEY" OR "api_key" filetype:json` | API keys in code |
| `site:pastebin.com "password"` | Paste site leaks |
| `site:github.com "password" "secret"` | GitHub secrets |
| `"username" OR "password" filetype:xls` | Spreadsheets with creds |
| `filetype:sql "INSERT INTO" "password"` | SQL dumps |
| `filetype:db OR filetype:mdb` | Database files |

### People Search

| Query | Use Case |
|-------|----------|
| `"John Doe" "CEO"` + site:linkedin.com | Executive lookup |
| `"@username" allintitle:` | Social media handles |
| `"phone" OR "email" filetype:csv` | Contact lists |
| `site:facebook.com "City Name"` | Local people |
| `"John Doe" filetype:pdf resume` | Resumes/CVs |

### Company/Organization Search

| Query | Use Case |
|-------|----------|
| `site:crunchbase.com OR site:linkedin.com/company` | Company data |
| `"company name" annual report filetype:pdf` | Financial reports |
| `site:sec.gov EDGAR "company"` | SEC filings |
| `site:news "company name" 2025` | Recent news |
| `"company" press release filetype:pdf` | Press releases |

### Domain/OSINT

| Query | Use Case |
|-------|----------|
| `site:whois.domaintools.com "domain"` | WHOIS data |
| `site:securitytrails.com "domain"` | DNS history |
| `site:waybackmachine.org "domain"` | Historical snapshots |
| `site:dnsdumpster.com "domain"` | DNS enumeration |
| `"@domain" -site:domain` | External mentions |

### Threat Intelligence

| Query | Use Case |
|-------|----------|
| `site:virustotal.com "domain"` | VirusTotal data |
| `site:shodan.io "query"` | IoT/暴露 services |
| `site:cve.mitre.org "software"` | CVE vulnerabilities |
| `site:nvd.nist.gov "CVE-"` | NIST vulnerability db |
| `"malware" OR "ransomware" site:blog` | Threat research |

### Public Records

| Query | Use Case |
|-------|----------|
| `site:gov "name" filetype:pdf` | Government docs |
| `site:courtlistener.com "name"` | Court records |
| `site:uscourts.gov "case"` | Federal court cases |
| `site:propublica.org "organization"` | Investigative journalism |

---

## Platform-Specific

### GitHub
| Dork | Use |
|------|-----|
| `org:github keyword` | Search within organization |
| `language:javascript api_key` | Search by language |
| `filename:*.env` | Find specific files |
| `user:username password` | Search user repos |

### LinkedIn
| Dork | Use |
|------|-----|
| `site:linkedin.com "CEO" "Company"` | Find executives |
| `site:linkedin.com/in/username` | Profile URL |

### Twitter/X
| Dork | Use |
|------|-----|
| `from:username since:2025-01-01` | Tweets from user |
| `#hashtag filter:images` | Images with hashtag |

### Paste Sites
| Dork | Use |
|------|-----|
| `site:pastebin.com "password"` | Password leaks |
| `site:pastebin.pl "api_key"` | API key leaks |

---

## Combined Dorks

```bash
# Find exposed AWS keys
site:github.com "AKIA" "aws_secret"

# Find vulnerable WordPress sites
site:wp.com inurl:wp-admin intext:password

# Find exposed .env files
filetype:env "DB_PASSWORD" OR "DATABASE_URL"

# Find PDF resumes with email
filetype:pdf resume "email" @gmail.com

# Find company SEC filings
site:sec.gov "10-K" "company name" 2025
```

---

## Quick Filters

| Filter | Syntax |
|--------|--------|
| Time | `after:2025-01-01`, `before:2025-12-31` |
| Location | `location:"Berlin"`, `near:Berlin` |
| Safe search | `safe:on` (Google) |
| File size | `filetype:pdf +site:gov` (adds results) |
