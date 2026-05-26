# LearnLens — Prompt Quality Comparison

---

## Task A — Notes Reviewer

### Missing Components in Original
- **Missing: System Instruction** — No AI persona or expertise is defined, so the model defaults to a generic assistant and does not apply professional academic evaluation standards.
- **Missing: Format** — No JSON output schema is provided, leaving the model to return varying structures (e.g., prose, lists) which breaks frontend parsing of specific keys like `clarity.score` and `topPriority`.
- **Missing: Constraints** — No guardrails are defined to prevent markdown wrapping, subjective editorializing, hallucination of facts, or score exaggeration (scoring > 8 without explicit justification).
- **Present: Context (barely)** — The note content is injected directly at the end of the prompt but is not bounded by delimiters, risking content-instruction confusion.
- **Present: Task (partially)** — "give feedback" is vague and fails to mention the three specific categories (clarity, completeness, accuracy) expected by the UI.

### Original Prompt
```javascript
const prompt = `give feedback on this note: ${content}`
```

### Rewritten Prompt
[Full five-component prompt will be added here]

### Test Input Used
```text
Mitosis is when cells divide. There are 4 phases. Prophase is when chromosomes condense. Metaphase the chromosomes line up. Anaphase they split. Telophase new cells form. DNA replicates before division starts. This is important for growth and repair.
```

### Bad Prompt Output
```text
Great job on these notes! You've correctly listed the four phases of mitosis (prophase, metaphase, anaphase, telophase) and their key events, as well as the replication of DNA and the general purpose of the process. To make it even better, you could specify that DNA replication occurs during interphase. Grade: A-
```

### Good Prompt Output
[Paste raw LLM response here — do not paraphrase]

### Improvement
[One sentence: missing component name + concrete structural difference in output]

---

## Task B — Placement Summariser

### Missing Components in Original
- **Missing: System Instruction** — No persona or privacy guidelines are set, so the model may violate GDPR/privacy rules by including personal names.
- **Missing: Task** — "summarize" is too general and does not specify the five required card fields: company, role, difficulty rating, key topics, and outcome.
- **Missing: Format** — No JSON schema is defined, leading to inconsistent structures and data types (e.g., difficulty rating returned as words instead of numbers, topics as prose list instead of string array).
- **Missing: Constraints** — Lacks strict limitations against using personal names, restricting difficulty to a 1–5 range, or speculating beyond the provided text.
- **Present: Context (barely)** — The text is injected directly without clear boundary delimiters.

### Original Prompt
```javascript
const prompt = `summarize this interview experience: ${text}`
```

### Rewritten Prompt
[Full five-component prompt will be added here]

### Test Input Used
```text
I interviewed at Google for a SWE intern role in March. The interview had 3 rounds. First was a screening call, then two technical rounds. They asked me about arrays and dynamic programming. I solved the first problem easily but struggled with the DP one. I was given an offer but turned it down due to relocation. The interviewers were nice and gave good feedback about my problem-solving approach.
```

### Bad Prompt Output
```text
Google Interview Summary for SWE Intern:
The candidate had 3 rounds of interviews in March (1 screening, 2 technical) covering arrays and DP. The candidate solved the first problem but struggled with the DP one. Despite this, the friendly interviewers gave positive feedback, leading to an offer which the candidate turned down due to relocation.
Difficulty: Medium
```

### Good Prompt Output
[Paste raw LLM response here — do not paraphrase]

### Improvement
[One sentence: missing component name + concrete structural difference in output]

---

## Task C — Error Analyst

### Missing Components in Original
- **Missing: System Instruction** — No professional debugging persona (e.g., senior backend debugging engineer) is established.
- **Missing: Task** — "why is there a bug" is vague and fails to instruct the model to extract rootCause, affectedComponent, severity level, and a recommendedFix.
- **Missing: Format** — No JSON format is provided, yielding unstructured prose paragraphs instead of a structured error card object.
- **Missing: Constraints** — Lacks guardrails to restrict severity to specific enum values (low/medium/high/critical), prevent markdown wrapping, and avoid speculation on details not in the stack trace.
- **Present: Context (barely)** — The error message is appended without bounding delimiters.

### Original Prompt
```javascript
const prompt = `why is there a bug: ${error_message}`
```

### Rewritten Prompt
[Full five-component prompt will be added here]

### Test Input Used
```text
TypeError: Cannot read properties of undefined (reading 'map')
    at UserList.render (/app/components/UserList.jsx:34:22)
    at processChild (/app/node_modules/react-dom/cjs/react-dom-server.node.development.js:3990:14)
    at resolve (/app/node_modules/react-dom/cjs/react-dom-server.node.development.js:4054:5)
    at ReactDOMServerRenderer.read (/app/node_modules/react-dom/cjs/react-dom-server.node.development.js:4402:29)
```

### Bad Prompt Output
```text
The error `TypeError: Cannot read properties of undefined (reading 'map')` means that you are trying to call the `.map()` method on a variable that is currently `undefined` instead of an array.

This is happening in the `UserList` component inside the `render` method at line 34 of `/app/components/UserList.jsx`. 

To fix this, you should check where the list/array is being passed to the `UserList` component (probably as a prop) and ensure it has a default value or is initialized before calling `.map()`. For example:
`users && users.map(...)` or `(users || []).map(...)`.
```

### Good Prompt Output
[Paste raw LLM response here — do not paraphrase]

### Improvement
[One sentence: missing component name + concrete structural difference in output]
