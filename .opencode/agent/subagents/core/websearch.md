---
name: WebSearch
description: Multi-engine web search agent with dorking capabilities. Supports Google, DuckDuckGo, Bing, Yandex, Baidu and APIs like Brave, SerpAPI, Google Custom Search, Apify.
mode: subagent
temperature: 0.1
permission:
  read:
    "./*": "allow"
    ".opencode/**/*": "allow"
    "*.md": "allow"
    "*.json": "allow"
    "*.yaml": "allow"
    "*.yml": "allow"
  bash: "allow"
  webfetch: "allow"
---