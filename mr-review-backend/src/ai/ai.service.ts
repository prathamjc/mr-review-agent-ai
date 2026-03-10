import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private openai: OpenAI;
  private genAI: GoogleGenerativeAI;
  
  private readonly systemPrompt = `You are a senior software engineer.
Review this pull request code and provide a structured JSON response.

Identify:
- bugs
- bad coding practices
- missing error handling
- performance issues
- security vulnerabilities (SQL injection, exposed secrets, unsafe APIs)

Assign a "qualityScore" from 0 to 10.
Determine "securityStatus" as "Secure", "Warning", or "Critical".
Provide a "summary" of the changes in 1-2 sentences.
Provide a "reviewMarkdown" containing the detailed review report.

Response MUST be a valid JSON object with the following keys:
{
  "qualityScore": number,
  "securityStatus": string,
  "summary": string,
  "reviewMarkdown": string
}

Markdown format for reviewMarkdown:
- Line numbers and actionable feedback.
- Use emojis for emphasis.
`;

  constructor(private configService: ConfigService) {
    const geminiKey = this.configService.get<string>('GEMINI_API_KEY');
    const openaiKey = this.configService.get<string>('OPENAI_API_KEY');

    if (geminiKey) {
      this.genAI = new GoogleGenerativeAI(geminiKey);
      this.logger.log('AI Service: Gemini Online');
    }
    
    if (openaiKey) {
      this.openai = new OpenAI({ apiKey: openaiKey });
      this.logger.log('AI Service: OpenAI Online');
    }
  }

  async reviewCode(diff: string): Promise<any> {
    if (!diff || diff.trim().length === 0) {
      return {
        qualityScore: 0,
        securityStatus: 'Unknown',
        summary: 'No changes detected.',
        reviewMarkdown: 'No changes found to review.',
      };
    }

    // Try Gemini First
    if (this.genAI) {
      try {
        const model = this.genAI.getGenerativeModel({ 
          model: 'gemini-2.5-flash',
          generationConfig: { responseMimeType: 'application/json' }
        });
        
        const result = await model.generateContent(`${this.systemPrompt}\n\nCode Diff:\n\n${diff}`);
        const response = await result.response;
        return JSON.parse(response.text());
      } catch (error) {
        this.logger.error(`Gemini Review Failed: ${error.message}`);
        if (!this.openai) throw error; // Rethrow if no fallback
      }
    }

    // Fallback to OpenAI
    if (this.openai) {
      try {
        const response = await this.openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: this.systemPrompt },
            { role: 'user', content: `Code Diff:\n\n${diff}` },
          ],
          temperature: 0.2,
          response_format: { type: 'json_object' },
        });

        const content = response.choices[0].message.content || '{}';
        return JSON.parse(content);
      } catch (error) {
        this.logger.error(`OpenAI Review Failed: ${error.message}`);
        throw error;
      }
    }

    throw new Error('No AI provider configured. Please add GEMINI_API_KEY or OPENAI_API_KEY to your .env file.');
  }
}
