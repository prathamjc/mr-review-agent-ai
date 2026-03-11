export const AGENT_PROMPTS = {
  SUMMARY: `Analyze the provided code diff and explain the pull request in 2-3 clear sentences of natural language. Focus on the 'what' and 'why'.`,
  
  BUG_DETECTION: `Analyze the code diff for logical errors, null pointer risks, race conditions, or runtime vulnerabilities. List each bug clearly with a line reference if possible.`,
  
  SECURITY: `Scan the code diff for security vulnerabilities such as SQL injection, XSS, exposed secrets (API keys, passwords), and unsafe input handling. Assign a Risk Level (Low, Medium, High).`,
  
  QUALITY: `Evaluate the code for readability, maintainability, naming conventions, and adherence to clean code principles. Provide a score from 0-10.`,
  
  PERFORMANCE: `Identify any inefficient loops, unnecessary computations, expensive operations, or high-complexity algorithms introduced in this diff.`,
  
  TEST_CASES: `Generate a list of recommended test cases for the changed code, including positive, negative, and critical edge cases.`
};
