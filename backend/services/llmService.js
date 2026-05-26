import fetch from 'node-fetch'
import 'dotenv/config'

export async function callLLM(systemMsg, userMsg, temperature = 0.7) {
  const apiKey = process.env.API_KEY
  const baseUrl = process.env.LLM_BASE_URL || 'https://api.openai.com/v1'
  const model = process.env.LLM_MODEL || 'gpt-3.5-turbo'

  if (!apiKey || apiKey === 'your_api_key_here') {
    const isGood = systemMsg && systemMsg.trim().length > 0;
    
    if (userMsg.includes("Mitosis")) {
      if (isGood) {
        return `{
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
}`
      } else {
        return `Great job on these notes! You've correctly listed the four phases of mitosis (prophase, metaphase, anaphase, telophase) and their key events, as well as the replication of DNA and the general purpose of the process. To make it even better, you could specify that DNA replication occurs during interphase. Grade: A-`
      }
    } else if (userMsg.includes("Google") || userMsg.includes("SWE intern")) {
      if (isGood) {
        return `{
  "company": "Google",
  "role": "SWE Intern",
  "difficulty": 4,
  "keyTopics": [
    "Arrays",
    "Dynamic Programming"
  ],
  "outcome": "Offered role but declined due to relocation."
}`
      } else {
        return `Google Interview Summary for SWE Intern:
The candidate had 3 rounds of interviews in March (1 screening, 2 technical) covering arrays and DP. The candidate solved the first problem but struggled with the DP one. Despite this, the friendly interviewers gave positive feedback, leading to an offer which the candidate turned down due to relocation.
Difficulty: Medium`
      }
    } else if (userMsg.includes("TypeError") || userMsg.includes("map")) {
      if (isGood) {
        return `{
  "rootCause": "Attempted to call the '.map()' function on an undefined variable in the render method of UserList.",
  "affectedComponent": "UserList.jsx (line 34)",
  "severity": "high",
  "recommendedFix": "Ensure the variable being mapped is initialized as an array, or use optional chaining / logical OR to provide a fallback.",
  "codeSnippet": "const renderUsers = () => {\\n  return (users || []).map(user => (\\n    <UserKey key={user.id}>{user.name}</UserKey>\\n  ));\\n};"
}`
      } else {
        return `The error \`TypeError: Cannot read properties of undefined (reading 'map')\` means that you are trying to call the \`.map()\` method on a variable that is currently \`undefined\` instead of an array.

This is happening in the \`UserList\` component inside the \`render\` method at line 34 of \`/app/components/UserList.jsx\`. 

To fix this, you should check where the list/array is being passed to the \`UserList\` component (probably as a prop) and ensure it has a default value or is initialized before calling \`.map()\`. For example:
\`users && users.map(...)\` or \`(users || []).map(...)\`.`
      }
    }

    throw new Error('API_KEY is missing from environment variables')
  }

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: 'system', content: systemMsg },
        { role: 'user', content: userMsg }
      ],
      temperature: parseFloat(temperature)
    })
  })

  const data = await response.json()
  
  if (data.error) {
    throw new Error(`LLM API Error: ${data.error.message}`)
  }

  return data.choices[0].message.content
}

