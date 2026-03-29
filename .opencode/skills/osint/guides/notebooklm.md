# NotebookLM Integration Guide for OSINT

NotebookLM is the **primary tool** for source retrieval and analytics in OSINT investigations. This guide covers installation, configuration, and OSINT-specific workflows.

---

## Table of Contents

1. [Installation & Setup](#installation--setup)
2. [Authentication](#authentication)
3. [Source Retrieval (Primary Use)](#source-retrieval-primary-use)
4. [Source Management](#source-management)
5. [Analytics & Analysis](#analytics--analysis)
6. [Output Generation](#output-generation)
7. [OSINT Workflow Integration](#osint-workflow-integration)
8. [Command Reference](#command-reference)
9. [Troubleshooting](#troubleshooting)

---

## Installation & Setup

### Prerequisites

This project uses a Python virtual environment (`.venv-./notebooklm.sh`) to isolate NotebookLM dependencies.

```bash
# Virtual environment is already set up at: .venv-./notebooklm.sh/
# Wrapper script: ./notebooklm.sh.sh

# Verify installation
./notebooklm.sh.sh --version
```

### Manual Installation (if needed)

```bash
# Create virtual environment
python3 -m venv .venv-./notebooklm.sh

# Activate virtual environment
source .venv-./notebooklm.sh/bin/activate

# Install ./notebooklm.sh-py
pip install ./notebooklm.sh-py

# Install with browser support (optional)
pip install "./notebooklm.sh-py[browser]"
playwright install chromium

# Create wrapper script
echo '#!/bin/bash
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec "$SCRIPT_DIR/.venv-./notebooklm.sh/bin/python" -m ./notebooklm.sh "$@"' > ./notebooklm.sh.sh
chmod +x ./notebooklm.sh.sh
```

---

## Authentication

### First-Time Login

```bash
# Run from project root
./notebooklm.sh.sh login
```

This opens a browser window. Sign in with your Google account to authorize NotebookLM access.

### Check Authentication Status

```bash
./notebooklm.sh.sh auth check --test
```

### Credential Storage

Credentials are stored locally in:
- macOS: `~/../notebooklm.sh/credentials.json`
- Linux: `~/.config/./notebooklm.sh/credentials.json`
- Windows: `%APPDATA%/./notebooklm.sh/credentials.json`

---

## Source Retrieval (Primary Use)

NotebookLM should be your **first choice** for source retrieval in OSINT investigations.

### Deep Research (Recommended)

Performs comprehensive research on a topic and auto-imports sources:

```bash
# Deep research mode - thorough analysis
./notebooklm.sh.sh research "Russian disinformation Estonia 2025" --mode deep --wait

# Fast research mode - quick results
./notebooklm.sh.sh research "Narva border situation" --mode fast --wait

# Specify number of sources to import
./notebooklm.sh.sh research "target name" --sources 10
```

**Output:** Creates a notebook with imported sources in `raw_data/./notebooklm.sh/research/`

### Web Research with Auto-Import

```bash
# Search web and auto-import top sources
./notebooklm.sh.sh source add-research "Estonia hybrid warfare threats" --sources 5

# Deep research variant
./notebooklm.sh.sh source add-research "NATO Baltic defense" --mode deep
```

---

## Source Management

### Add Sources Manually

```bash
# Add URL
./notebooklm.sh source add "https://example.com/article"

# Add PDF file
./notebooklm.sh source add "./documents/report.pdf"

# Add YouTube video
./notebooklm.sh source add "https://youtube.com/watch?v=..."

# Add Google Drive document
./notebooklm.sh source add "drive://document-id"

# Add pasted text
./notebooklm.sh source add-text "Your text content here"
```

### List Sources

```bash
# List all sources in current notebook
./notebooklm.sh source list

# List all notebooks
./notebooklm.sh list

# Show notebook details
./notebooklm.sh metadata
```

### Manage Notebooks

```bash
# Create new notebook
./notebooklm.sh create "OSINT - Target Name"

# Switch to notebook
./notebooklm.sh use <notebook_id>

# Rename notebook
./notebooklm.sh rename "New Name"

# Delete notebook
./notebooklm.sh delete <notebook_id>
```

---

## Analytics & Analysis

### Chat with Sources (Primary Analysis)

```bash
# Ask questions about imported sources
./notebooklm.sh ask "What are the key actors in this investigation?"

# Ask about specific aspects
notbooklm ask "What is the timeline of events?"

# Query for entities
./notebooklm.sh ask "List all organizations mentioned and their affiliations"
```

**Best Practices:**
- Be specific in questions
- Ask for sources/citations in answers
- Use follow-up questions for depth

### Generate Analytics Outputs

#### Mind Maps

```bash
# Generate mind map
./notebooklm.sh generate mind-map

# Download as JSON (for visualization tools)
./notebooklm.sh download mind-map ./mindmap.json
```

#### Data Tables

```bash
# Generate comparison table
./notebooklm.sh generate data-table "Compare actors, their affiliations, and key dates"

# Download as CSV
./notebooklm.sh download data-table ./analysis.csv
```

#### Quizzes & Flashcards

```bash
# Generate quiz
./notebooklm.sh generate quiz --quantity more --difficulty hard

# Download quiz
./notebooklm.sh download quiz --format json ./quiz.json
./notebooklm.sh download quiz --format markdown ./quiz.md

# Generate flashcards
./notebooklm.sh generate flashcards --quantity more

# Download flashcards
./notebooklm.sh download flashcards --format json ./cards.json
```

---

## Output Generation

### Audio Briefings (Podcasts)

```bash
# Generate audio overview
./notebooklm.sh generate audio "Executive briefing on findings"

# Deep dive format (detailed)
./notebooklm.sh generate audio "Comprehensive analysis" --format deep-dive

# Brief format (concise)
./notebooklm.sh generate audio "Quick summary" --format brief

# Wait for generation to complete
./notebooklm.sh generate audio "Briefing" --wait

# Download
./notebooklm.sh download audio ./briefing.mp3
```

**Formats:**
- `deep-dive` - Detailed 15+ minute discussion
- `brief` - Concise 5-minute summary
- `critique` - Analytical review
- `debate` - Two-sided discussion

**Lengths:** `short`, `medium`, `long`

### Video Overviews

```bash
# Generate video
./notebooklm.sh generate video "Summary"

# With specific style
./notebooklm.sh generate video --style whiteboard
./notebooklm.sh generate video --style infographic
./notebooklm.sh generate video --style cinematic

# Wait for generation
./notebooklm.sh generate video --style whiteboard --wait

# Download
./notebooklm.sh download video ./overview.mp4

# Cinematic video (documentary style)
./notebooklm.sh generate cinematic-video "Documentary summary" --wait
./notebooklm.sh download cinematic-video ./documentary.mp4
```

**Visual Styles:**
- `whiteboard` - Animated drawings
- `infographic` - Data visualization
- `cinematic` - High-quality video

### Slide Decks

```bash
# Generate slide deck
./notebooklm.sh generate slide-deck

# Detailed format
./notebooklm.sh generate slide-deck --format detailed

# Download as PDF
./notebooklm.sh download slide-deck ./slides.pdf

# Download as PPTX (editable)
./notebooklm.sh download slide-deck --format pptx ./slides.pptx
```

### Infographics

```bash
# Generate infographic
./notebooklm.sh generate infographic

# Portrait orientation
./notebooklm.sh generate infographic --orientation portrait

# Landscape orientation
./notebooklm.sh generate infographic --orientation landscape

# Download
./notebooklm.sh download infographic ./infographic.png
```

### Reports

```bash
# Generate briefing document
./notebooklm.sh generate report --type briefing

# Study guide
./notebooklm.sh generate report --type study-guide

# Blog post
./notebooklm.sh generate report --type blog-post

# Download
./notebooklm.sh download report ./report.md
```

---

## OSINT Workflow Integration

### Standard OSINT Workflow with NotebookLM

#### Phase 1: Planning

```bash
# Research background on target
./notebooklm.sh research "target background" --mode deep --wait

# Export sources to investigation folder
./notebooklm.sh download sources ./raw_data/./notebooklm.sh/sources/
```

#### Phase 2: Collection (Source Retrieval)

```bash
# Primary: Use NotebookLM research
./notebooklm.sh research "investigation topic" --mode deep --wait

# Add specific sources
./notebooklm.sh source add "https://relevant-article.com"
./notebooklm.sh source add "https://youtube.com/watch?v=..."

# Auto-import from web search
./notebooklm.sh source add-research "specific aspect" --sources 5
```

#### Phase 3: Processing

```bash
# Chat with sources to extract key information
./notebooklm.sh ask "Summarize the main findings"
./notebooklm.sh ask "What are the key entities and their relationships?"
./notebooklm.sh ask "What is the timeline of events?"

# Save chat to notes
./notebooklm.sh chat save
```

#### Phase 4: Analysis

```bash
# Generate mind map for visual analysis
./notebooklm.sh generate mind-map
./notebooklm.sh download mind-map ./raw_data/./notebooklm.sh/outputs/mind-maps/analysis.json

# Generate data tables for comparison
./notebooklm.sh generate data-table "Compare all actors, their affiliations, actions"
./notebooklm.sh download data-table ./raw_data/./notebooklm.sh/outputs/data-tables/actors.csv

# Generate quiz to test understanding
./notebooklm.sh generate quiz --difficulty medium
```

#### Phase 5: Dissemination

```bash
# Generate audio briefing for stakeholders
./notebooklm.sh generate audio "Executive Summary" --format deep-dive --wait
./notebooklm.sh download audio ./reports/briefing.mp3

# Generate video overview
./notebooklm.sh generate video --style infographic --wait
./notebooklm.sh download video ./reports/overview.mp4

# Generate slide deck
./notebooklm.sh generate slide-deck --format detailed
./notebooklm.sh download slide-deck ./reports/slides.pdf
```

### Investigation Folder Structure

```
.tmp/osint/investigations/{cycle_key}/
├── raw_data/
│   └── ./notebooklm.sh/
│       ├── sources/              # Imported sources
│       │   └── {source_id}/
│       ├── research/             # Research queries
│       │   └── {query}_{timestamp}/
│       ├── chat/                # Chat history
│       │   └── {question}_{timestamp}.json
│       └── outputs/              # Generated artifacts
│           ├── audio/
│           │   └── briefing.mp3
│           ├── video/
│           │   └── overview.mp4
│           ├── mind-maps/
│           │   └── analysis.json
│           └── data-tables/
│               └── actors.csv
└── reports/
    └── cycle_{n}_report.md
```

---

## Command Reference

### Research Commands

| Command | Description |
|---------|-------------|
| `./notebooklm.sh research "query"` | Perform research and import sources |
| `./notebooklm.sh research "query" --mode deep` | Deep research mode |
| `./notebooklm.sh research "query" --sources N` | Import N sources |

### Source Commands

| Command | Description |
|---------|-------------|
| `./notebooklm.sh source add "url"` | Add URL source |
| `./notebooklm.sh source add "file"` | Add file source |
| `./notebooklm.sh source add-research "query"` | Web research with auto-import |
| `./notebooklm.sh source list` | List sources |
| `./notebooklm.sh source remove <id>` | Remove source |

### Chat Commands

| Command | Description |
|---------|-------------|
| `./notebooklm.sh ask "question"` | Ask sources |
| `./notebooklm.sh chat history` | View chat history |
| `./notebooklm.sh chat save` | Save chat to notes |

### Generate Commands

| Command | Description |
|---------|-------------|
| `./notebooklm.sh generate audio "instructions"` | Generate audio overview |
| `./notebooklm.sh generate video` | Generate video overview |
| `./notebooklm.sh generate mind-map` | Generate mind map |
| `./notebooklm.sh generate data-table "query"` | Generate data table |
| `./notebooklm.sh generate quiz` | Generate quiz |
| `./notebooklm.sh generate flashcards` | Generate flashcards |
| `./notebooklm.sh generate infographic` | Generate infographic |
| `./notebooklm.sh generate slide-deck` | Generate slide deck |
| `./notebooklm.sh generate report` | Generate report |

### Download Commands

| Command | Description |
|---------|-------------|
| `./notebooklm.sh download audio <file>` | Download audio |
| `./notebooklm.sh download video <file>` | Download video |
| `./notebooklm.sh download mind-map <file>` | Download mind map |
| `./notebooklm.sh download data-table <file>` | Download data table |
| `./notebooklm.sh download quiz <file>` | Download quiz |
| `./notebooklm.sh download flashcards <file>` | Download flashcards |
| `./notebooklm.sh download infographic <file>` | Download infographic |
| `./notebooklm.sh download slide-deck <file>` | Download slide deck |

### Notebook Commands

| Command | Description |
|---------|-------------|
| `./notebooklm.sh list` | List notebooks |
| `./notebooklm.sh create "name"` | Create notebook |
| `./notebooklm.sh use <id>` | Switch notebook |
| `./notebooklm.sh rename "name"` | Rename notebook |
| `./notebooklm.sh delete <id>` | Delete notebook |
| `./notebooklm.sh metadata` | Show notebook metadata |

---

## Troubleshooting

### Authentication Issues

```bash
# Check auth status
./notebooklm.sh auth check --test

# Re-authenticate
./notebooklm.sh login
```

### Rate Limiting

If you encounter rate limits:
- Wait a few minutes between requests
- Use `--wait` flag for generation commands
- Consider batching operations

### Source Import Failures

Some sources may fail to import. Try:
- Different URL format
- Download file locally first, then add
- Use YouTube video URLs directly

### Generation Timeouts

Use `--wait` flag for generation commands:
```bash
./notebooklm.sh generate audio "briefing" --wait
```

---

## Best Practices for OSINT

1. **Always start with NotebookLM research** - It's faster and more comprehensive
2. **Save chat outputs** - Document key findings from source analysis
3. **Use mind maps for complex investigations** - Visualize relationships
4. **Generate audio briefings** - Quick stakeholder updates
5. **Export outputs to investigation folder** - Maintain traceability
6. **Use deep research mode** - For thorough investigation starts
7. **Follow up with websearch/social** - Only if NotebookLM insufficient

---

## Additional Resources

- [./notebooklm.sh-py GitHub](https://github.com/teng-lin/./notebooklm.sh-py)
- [CLI Reference](https://github.com/teng-lin/./notebooklm.sh-py/blob/main/docs/cli-reference.md)
- [Python API](https://github.com/teng-lin/./notebooklm.sh-py/blob/main/docs/python-api.md)
- [Configuration](https://github.com/teng-lin/./notebooklm.sh-py/blob/main/docs/configuration.md)
