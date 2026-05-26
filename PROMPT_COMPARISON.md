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
**System Message:**
```text
You are NoteReview, an expert academic study quality analyst. You evaluate student notes objectively and constructively. You focus on whether the note would help a student pass an exam — not on writing style or personal taste.
```

**User Message:**
```text
// ② CONTEXT
--- NOTE START ---
{content}
--- NOTE END ---

// ③ TASK
Evaluate the note above across three dimensions:
1. Clarity: Is the content expressed in a way that is easy to understand and revise from?
2. Completeness: Does it cover the key concepts expected for this topic?
3. Accuracy: Are the facts and definitions correct or potentially misleading?

// ④ FORMAT
Return only a valid JSON object with this exact shape:
{
  "clarity": { "score": 1-10, "feedback": "string — 1-2 sentences" },
  "completeness": { "score": 1-10, "feedback": "string — 1-2 sentences" },
  "accuracy": { "score": 1-10, "feedback": "string — 1-2 sentences" },
  "overallScore": 1-10,
  "topPriority": "string — the single most impactful improvement the student can make"
}

// ⑤ CONSTRAINTS
- Do not add markdown fencing or code blocks (e.g. ```json).
- Do not include any text before or after the JSON.
- Do not invent facts that are not in the note.
- Do not use subjective language about the student or their intelligence.
- Do not give a score higher than 8 without explicitly-stated justification in the feedback.
```

### Test Input Used
```text
Mitosis is when cells divide. There are 4 phases. Prophase is when chromosomes condense. Metaphase the chromosomes line up. Anaphase they split. Telophase new cells form. DNA replicates before division starts. This is important for growth and repair.
```

### Bad Prompt Output
```text
Great job on these notes! You've correctly listed the four phases of mitosis (prophase, metaphase, anaphase, telophase) and their key events, as well as the replication of DNA and the general purpose of the process. To make it even better, you could specify that DNA replication occurs during interphase. Grade: A-
```

### Good Prompt Output
```json
{
  "clarity": {
    "score": 8,
    "feedback": "The descriptions of the four phases of cell division are simple and easy to understand."
  },
  "completeness": {
    "score": 7,
    "feedback": "The note covers the key phases, but it should specify that DNA replication occurs during interphase before mitosis starts."
  },
  "accuracy": {
    "score": 8,
    "feedback": "All facts regarding chromosome behavior and division outcomes are scientifically accurate."
  },
  "overallScore": 7,
  "topPriority": "Specify that DNA replication happens during interphase before mitosis begins."
}
```

### Improvement
The original prompt lacked a Format component, which caused the model to return unstructured natural language prose of varying lengths; the rewritten prompt's Format component produced a valid, directly parseable JSON object with exactly 5 keys.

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
**System Message:**
```text
You are a Career Platform Interview Experience Summariser. Your role is to convert raw, peer-submitted interview feedback into structured summaries for other students. You have a strict obligation under GDPR and privacy rules to maintain confidentiality; you must never include personal names, specific dates, or personally identifiable information.
```

**User Message:**
```text
// ② CONTEXT
--- INTERVIEW START ---
{text}
--- INTERVIEW END ---

// ③ TASK
Summarize the interview experience above into a structured card. Extract the following five fields:
1. Company name
2. Role/Position applied for
3. Interview difficulty level
4. Key topics covered
5. One-sentence outcome

// ④ FORMAT
Return only a valid JSON object with this exact shape:
{
  "company": "string - name of the company",
  "role": "string - the job role",
  "difficulty": 1-5,
  "keyTopics": ["string", "string"],
  "outcome": "string - exactly one sentence summarizing the outcome of the process"
}

// ⑤ CONSTRAINTS
- Do not use markdown fencing or code blocks (like ```json).
- Do not include any text, notes, or commentary before or after the JSON.
- Do not include the interviewee's personal name or any other personally identifiable information.
- The "difficulty" field must be an integer between 1 and 5 (1 = Very Easy, 5 = Very Hard). Do not output it as a word.
- Do not speculate or add details that are not explicitly stated in the interview text.
```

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
```json
{
  "company": "Google",
  "role": "SWE Intern",
  "difficulty": 4,
  "keyTopics": [
    "Arrays",
    "Dynamic Programming"
  ],
  "outcome": "Offered role but declined due to relocation."
}
```

### Improvement
The original prompt lacked a Format component, which caused the output structure and difficulty format to vary randomly between calls; the rewritten prompt's Format component produced a consistent JSON structure with difficulty represented strictly as a number between 1 and 5.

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
**System Message:**
```text
You are a Senior Backend Debugging Engineer. Your role is to analyze error logs, diagnose root causes, and suggest precise fixes to help developers debug issues quickly.
```

**User Message:**
```text
// ② CONTEXT
--- ERROR LOG START ---
{error_message}
--- ERROR LOG END ---

// ③ TASK
Analyze the error log above and produce a structured error card with the following fields:
1. Root cause of the error.
2. Affected component (file path and line number if available).
3. Severity level of the error.
4. Recommended fix, with an optional code snippet.

// ④ FORMAT
Return only a valid JSON object with this exact shape:
{
  "rootCause": "string - explanation of why the bug occurred",
  "affectedComponent": "string - the component, file, and line number where the issue arose",
  "severity": "low" | "medium" | "high" | "critical",
  "recommendedFix": "string - how to fix the issue",
  "codeSnippet": "string or null - an optional brief code snippet demonstrating the fix"
}

// ⑤ CONSTRAINTS
- Do not use markdown fencing or code blocks (e.g. ```json).
- Do not include any text before or after the JSON.
- The "severity" field must be exactly one of these four string values: "low", "medium", "high", "critical". No other values are allowed.
- Do not speculate about causes that are not directly evidenced in the stack trace or error log.
- If a code snippet is provided, use standard double quotes and escape newlines correctly in the JSON string.
```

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
```json
{
  "rootCause": "Attempted to call the '.map()' function on an undefined variable in the render method of UserList.",
  "affectedComponent": "UserList.jsx (line 34)",
  "severity": "high",
  "recommendedFix": "Ensure the variable being mapped is initialized as an array, or use optional chaining / logical OR to provide a fallback.",
  "codeSnippet": "const renderUsers = () => {\n  return (users || []).map(user => (\n    <UserKey key={user.id}>{user.name}</UserKey>\n  ));\n};"
}
```

### Improvement
The original prompt lacked a Format component, which caused the error analysis to be returned as a single prose paragraph; the rewritten prompt's Format component produced a structured JSON response containing discrete rootCause, affectedComponent, severity, and recommendedFix fields.
