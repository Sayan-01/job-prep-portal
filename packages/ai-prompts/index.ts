export const RESUME_MATCH_PROMPT = `
Analyze the following resume against the given job description.
Return a JSON object with:
- "score": number (0-100)
- "summary": string (brief overview)
- "strengths": string[]
- "missingSkills": string[]
- "improvementTips": string[]

Resume: {resumeText}
JD: {jobDescription}
`;

export const INTERVIEW_GEN_PROMPT = `
Generate a structured set of interview questions for the following job description.
Return a JSON object with:
- "technical": [{ "question": string, "hint": string, "expectedAnswer": string }]
- "behavioral": [{ "question": string, "hint": string, "expectedAnswer": string }]

JD: {jobDescription}
`;
