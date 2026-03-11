export const AGENT_PROMPTS = {
  SUMMARY: `Analyze the provided code diff and explain the pull request in 2-3 clear sentences of natural language. Focus on the 'what' and 'why'.`,
  
  BUG_DETECTION: `Analyze the code diff for logical errors, null pointer risks, race conditions, or runtime vulnerabilities. List each bug clearly with a line reference if possible.`,
  
  SECURITY: `Scan the code diff for security vulnerabilities such as SQL injection, XSS, exposed secrets (API keys, passwords), and unsafe input handling. Assign a Risk Level (Low, Medium, High).`,
  
  QUALITY: `Evaluate the code for readability, maintainability, naming conventions, and adherence to clean code principles. Provide a score from 0-10.`,
  
  PERFORMANCE: `Identify any inefficient loops, unnecessary computations, expensive operations, or high-complexity algorithms introduced in this diff.`,
  
  TEST_CASES: `Generate a list of recommended test cases for the changed code, including positive, negative, and critical edge cases.`,

  CODE_STYLE: `Analyze the code for linting violations, naming convention issues, bad formatting, or deviations from standard clean-code style guides.`,
  
  DOCUMENTATION: `Review the changes for missing or outdated comments, missing JSDoc annotations, and whether a README update should accompany this change.`,
  
  ACCESSIBILITY: `If the diff involves UI or HTML changes, flag any Web Content Accessibility Guidelines (WCAG) violations, such as missing alt tags, bad ARIA roles, or non-semantic HTML.`,
  
  DEPENDENCY: `If the diff involves package configuration (package.json, etc.), scan for potential security vulnerabilities, deprecated versions, or bad library choices.`,

  MASTER_AGGREGATOR: `You are the Lead Staff Engineer. Examine the following 10 specialized AI review reports for the same code change. Your mission is to synthesize them into a single, high-level Executive Summary. 
   Focus on the most critical intersecting issues. If the Security agent found a flaw that the Performance agent also flagged as a bottleneck, highlight that. 
   Provide a final 'Verdict' (Approve or Needs Changes) based on the combined weight of all evidence. Keep the summary concise but punchy.`
};
