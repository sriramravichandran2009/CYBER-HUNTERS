# SRI STUDY AI — Team CYBER HUNTERS

> **HackNorth: Polar Edition (17–18 Dec 2026 · VIT Chennai)**  
> **Track:** 05 — Open Innovation (`Problem Statement ID: 5`)  
> **Team Members:** **SRIRAM S** *(Project Manager)* · **SRI HARI S** *(Backend)* · **SURENDHARAN C** *(Testing & Developing)* · **YOGESH N** *(UI and UX)* · **VARRUN VIJAY EAS** *(Frontend)*

---

## 1. Problem & Solution Overview
Students preparing for classes and competitive exams often switch between calculators, 50+ page PDFs, search engines, and cloud AI wrappers that require paid API keys, fail offline, or hallucinate confidently on basic facts (for example, returning *"Ninth planet"* on noisy Wikipedia searches for *"Which planet is known as the Red Planet?"*).

**SRI STUDY AI** is an offline-first, guardrail-protected student study web application built in pure **HTML5, CSS3, Vanilla JavaScript**, and a lightweight **PowerShell `TcpListener` local HTTP server** (`serve-local.ps1`). It combines deterministic offline solvers, relevance-scored search, PDF document analysis, interactive MCQ quizzes (`1–100` questions), and strict anti-hallucination / scope guardrails.

---

## 2. System Architecture & Data Execution Flow

```mermaid
flowchart LR
    A["Client UI (index.html + styles.css)<br/>Prompt, PDFs <= 500 MB, Practice Quiz"] -->|raw input| B["Validation & Guardrails<br/>Code-Refusal Gate, Type-Error Check, Query Focus Parser"]
    B -->|clean tokens| C{"Core Routing Engine<br/>(app.js)"}
    C -->|"< 1 ms"| D1["Offline Math, Unit & Equation Solver"]
    C -->|"< 1 ms"| D2["Verified GK & Study KB Lookup Tables"]
    C -->|local parse| D3["PDF / TXT / CSV Analyzer + Scan Check"]
    C -->|optional| D4["Wikipedia Scorer (1.7 s timeout) / Ollama / Cloud APIs"]
    D1 & D2 & D3 & D4 -->|verified answer| E["Answer Highlighter + Cache v4<br/>(Browser localStorage, SHA-256 Auth)"]
```

### Core Data & Edge-Case Handling
1. **Input Entry:** Students authenticate locally (`salted SHA-256` in `localStorage`) or use 1-click Demo Login, then type study questions, start Practice Quizzes, or drag-and-drop study files up to `500 MB` (`PDF`, `.txt`, `.md`, `.csv`, `.json`, images).
2. **Pre-Routing Validation & Refusal Rules:**
   - **Study-Only Code Gate (`getCodeRefusalReply`):** Refuses coding/programming prompts (`.py`, `.js`, `.html`, `c++`, code uploads) with `"Sorry, I cannot help. I can only help for studying."` while allowing biological/academic terms (`genetic code`, `binary code`, `100 c to f`).
   - **Typing Mistake Gate (`detectTypingError`):** Flags keyboard-mash gibberish (e.g., `hejncinecfnejc efjnc`) or symbol-only inputs cleanly instead of wasting LLM tokens.
3. **Solver, Retrieval & Verification:**
   - **Math & Verified GK (`trySolveMathOrAlgebra`, `trySolveUnitOrFormula`, `tryMatchVerifiedStudyFact`):** Solves quadratic/linear equations, conversions, and verified Solar System, India/World GK, elements, formulas, and SI units in `<= 30 ms` offline.
   - **Wikipedia Relevance Verification (`scoreWikipediaArticle`):** Strips noisy framing (`Which ... is known as ...`), penalizes unrelated movies/disambiguations, rejects low-score mismatches (`score <= 14` or missing non-category terms), and refuses instead of guessing when unverified.
   - **Timeout & Error Recovery:** External API fetches are strictly bounded (`1400–1700 ms` `AbortController` timeout) and fall back gracefully offline.
4. **State Persistence:** All user auth hashes, user-entered API keys, chats, and cache entries (`sriStudyAnswerCache_v4`) stay strictly in the browser's local storage with zero exposed secrets in this repository.

---

## 3. Components, Tech Stack & Dependencies
| Component | Choice / Licence | Why Chosen |
|---|---|---|
| **Frontend UI** | HTML5, CSS3, Vanilla JS (Zero npm build) | Instant startup, zero toolchain friction on low-spec laptops |
| **Local HTTP Server** | `serve-local.ps1` + `Start-Sri-Study-AI.bat` (Windows PowerShell 5.1 `TcpListener`) | Avoids `file://` CORS blocks for PDF.js & local testing with zero installs |
| **PDF Parsing** | Native stream parser + Mozilla `PDF.js` CDN (`Apache-2.0`) fallback | Works offline for standard PDFs and upgrades automatically when online |
| **Knowledge / Dictionary APIs** | Wikipedia Action API (`CC BY-SA 4.0`), Free Dictionary API (`MIT`), Google Fonts (`SIL OFL`) | Free public encyclopedic/linguistic lookups without API keys |
| **Optional AI Runtimes** | `Ollama` (`MIT` — `qwen2.5:0.5b`, `llama3.2`) or user keys for `Groq`, `OpenRouter`, `Gemini`, `OpenAI` | Supports full offline local LLMs or fast cloud vision/chat when needed |
| **Data & Assets** | `sample-study-notes.pdf` (self-written synthetic notes) + textbook GK lookups | Zero real personal or scraped citizen data |

---

## 4. How to Run & Test Locally
### Run the App (Recommended — Windows)
1. Double-click **`Start-Sri-Study-AI.bat`** inside the project folder (or run `powershell -NoProfile -ExecutionPolicy Bypass -File serve-local.ps1`).
2. Your browser opens automatically at `http://127.0.0.1:5522/index.html` (ports `5522–5535`).
3. Click **Quick Demo Login as Sri** (or create a local account).

### Environment / API Configuration (Optional — App Works Offline Without Keys)
- **Local AI (`Ollama`):** Install from [ollama.com](https://ollama.com/download), pull a compact model (`ollama pull qwen2.5:0.5b`), and pick **Ollama** inside **⚙ API Key**. *(If running from another local port, set `OLLAMA_ORIGINS=*` in Windows environment variables.)*
- **Cloud Vision / Chat (Optional):** Open **⚙ API Key** in the UI and paste your own **Groq**, **OpenRouter**, **Google Gemini**, or **OpenAI** key — stored locally in `localStorage` only, never committed to files.

### Automated Verification Check (Headless Chrome)
Ensure Chrome is installed (`C:\Program Files\Google\Chrome\Application\chrome.exe`) and run the DOM + E2E check suite against a headless browser session to verify math, GK, quizzes, local PDF parsing, code refusal, and typo gates.

---

## 5. Evaluation Results & Known Limitations
Measured in automated headless Chrome evaluation across **32 realistic & adversarial cases** (Math, Verified GK, Quiz typo/stress checks up to 50 MCQs, poisoned Wikipedia ranker scenarios, PDF parsing, and guardrails):

| Metric | Measured Result | Scope / Conditions |
|---|---|---|
| **Accuracy (All Test Cases)** | **100% (`32 / 32` passed)** | Real browser execution with sandboxed Wikipedia mock for unseen-trivia ranker tests |
| **Mean Latency** | **`247.5 ms` (`0.25 s`)** | `0–30 ms` for Math, Verified GK, Quizzes & Guards; `~3.6 s` max for PDF CDN fallback |
| **Test Size** | **`32` E2E checks** | Covers Math (`4`), GK (`14`), Study/Identity (`2`), Safeguards (`2`), Guardrails (`7`), Quizzes (`2`), PDF (`1`) |

### Honest Known Limitations & Next Steps
- **Scanned / Handwritten PDFs Offline:** Client-side PDF parsing cannot reliably OCR image-only/handwritten PDFs offline without risking garbled guesses; `isHandwrittenOrGarbledOcr` detects corrupted text and prompts the user to switch to a Vision model (`Groq Llama 4 Scout` or `Gemini`).
- **Mocked vs. Live Parts in Evaluation:** Deterministic math, GK tables, local PDF stream extraction, quizzes, and guardrails execute 100% offline/live; unseen Wikipedia search tests used deterministic mocked Wikipedia payloads in sandboxed tests.
- **Latency Trade-Off:** Offline PDF uploads wait for the `PDF.js` CDN timeout (`~3.6 s`) before invoking native local stream parsing; bundling `PDF.js` locally will cut this to `< 200 ms`.
- **No Cloud Backend Sync:** All data resides in single-browser `localStorage`. Future iterations will add local WASM OCR (`Tesseract.js`), client-side vector chunking with page/passage citations, multilingual Tamil/Hindi/Telugu modules, and multi-device sync.

---

## 6. Hackathon Compliance Declaration
- **Pre-Built Work Declared:** The base UI shell (`index.html`, `styles.css`, initial chat/auth layout) was built prior to the hackathon; during the HackNorth workflow, **Team CYBER HUNTERS** built/refined the Verified GK lookup engine, Wikipedia relevance ranker & no-guess safeguards, Study-Only code refusal gate, 32-case headless Chrome evaluation suite, technical architecture documentation, and the presentation deck (`SRI_STUDY_AI_HackNorth_Deck.pptx`).
- **AI Assistants Used:** Antigravity AI coding assistant was used for iterative JavaScript debugging, regex validation, test-harness automation, and deck formatting.
