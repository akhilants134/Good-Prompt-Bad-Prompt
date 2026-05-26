// prompts/rewritten.js
// Students: implement all three prompts using the five-component structure.
// Each prompt must have: system instruction, context with delimiters, task, format (JSON shape), constraints.
// Label each section with a comment.

// Task A — Notes Reviewer
// Used by: GET /api/notes/:id/review
// Expected by UI: { clarity: { score, feedback }, completeness: { score, feedback }, accuracy: { score, feedback }, overallScore, topPriority }
export const TASK_A_PROMPT = (content) => ({
  // ① SYSTEM INSTRUCTION
  systemMsg: `You are NoteReview, an expert academic study quality analyst. You evaluate student notes objectively and constructively. You focus on whether the note would help a student pass an exam — not on writing style or personal taste.`,

  // ② CONTEXT, ③ TASK, ④ FORMAT, ⑤ CONSTRAINTS
  userMsg: `// ② CONTEXT
--- NOTE START ---
${content}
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
- Do not add markdown fencing or code blocks (e.g. \`\`\`json).
- Do not include any text before or after the JSON.
- Do not invent facts that are not in the note.
- Do not use subjective language about the student or their intelligence.
- Do not give a score higher than 8 without explicitly-stated justification in the feedback.`
})

// Task B — Placement Summariser
// Used by: GET /api/interviews/:id/summary
// Expected by UI: { company, role, difficulty: number, keyTopics: string[], outcome }
export const TASK_B_PROMPT = (text) => ({
  // ① SYSTEM INSTRUCTION
  systemMsg: `You are a Career Platform Interview Experience Summariser. Your role is to convert raw, peer-submitted interview feedback into structured summaries for other students. You have a strict obligation under GDPR and privacy rules to maintain confidentiality; you must never include personal names, specific dates, or personally identifiable information.`,

  // ② CONTEXT, ③ TASK, ④ FORMAT, ⑤ CONSTRAINTS
  userMsg: `// ② CONTEXT
--- INTERVIEW START ---
${text}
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
- Do not use markdown fencing or code blocks (like \`\`\`json).
- Do not include any text, notes, or commentary before or after the JSON.
- Do not include the interviewee's personal name or any other personally identifiable information.
- The "difficulty" field must be an integer between 1 and 5 (1 = Very Easy, 5 = Very Hard). Do not output it as a word.
- Do not speculate or add details that are not explicitly stated in the interview text.`
})

// Task C — Error Analyst
// Used by: POST /api/errors/analyse
// Expected by dashboard: { rootCause, affectedComponent, severity: 'low'|'medium'|'high'|'critical', recommendedFix, codeSnippet? }
export const TASK_C_PROMPT = (error_message) => ({
  // ① SYSTEM INSTRUCTION
  systemMsg: `You are a Senior Backend Debugging Engineer. Your role is to analyze error logs, diagnose root causes, and suggest precise fixes to help developers debug issues quickly.`,

  // ② CONTEXT, ③ TASK, ④ FORMAT, ⑤ CONSTRAINTS
  userMsg: `// ② CONTEXT
--- ERROR LOG START ---
${error_message}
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
- Do not use markdown fencing or code blocks (e.g. \`\`\`json).
- Do not include any text before or after the JSON.
- The "severity" field must be exactly one of these four string values: "low", "medium", "high", "critical". No other values are allowed.
- Do not speculate about causes that are not directly evidenced in the stack trace or error log.
- If a code snippet is provided, use standard double quotes and escape newlines correctly in the JSON string.`
})
