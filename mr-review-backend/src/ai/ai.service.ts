import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import axios from 'axios';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private openai: OpenAI;
  private groq: OpenAI;
  private together: OpenAI;
  private genAI: GoogleGenerativeAI;
  private readonly systemPrompt = `You are a senior software engineer. 
Review this pull request code and provide a structured JSON response.
Identify bugs, security risks, quality issues, and performance bottlenecks.
Return ONLY raw JSON.`;

  constructor(private configService: ConfigService) {
    const geminiKey = this.configService.get<string>('GEMINI_API_KEY');
    const openaiKey = this.configService.get<string>('OPENAI_API_KEY');
    const groqKey = this.configService.get<string>('GROQ_API_KEY');
    const togetherKey = this.configService.get<string>('TOGETHER_API_KEY');

    if (geminiKey) this.genAI = new GoogleGenerativeAI(geminiKey);
    if (openaiKey) this.openai = new OpenAI({ apiKey: openaiKey });
    
    if (groqKey) {
      this.groq = new OpenAI({
        apiKey: groqKey,
        baseURL: 'https://api.groq.com/openai/v1',
      });
    }

    if (togetherKey) {
      this.together = new OpenAI({
        apiKey: togetherKey,
        baseURL: 'https://api.together.xyz/v1',
      });
    }
  }

  async reviewCode(diff: string, customPrompt?: string): Promise<any> {
    const prompt = customPrompt || this.systemPrompt;
    if (!diff || diff.trim().length === 0) {
      return {
        qualityScore: 0,
        uxScore: 0,
        securityStatus: 'Unknown',
        summary: 'No changes detected.',
        reviewMarkdown: 'No changes found to review.',
      };
    }

    // Agent V2 Logic: Priority Groq -> Together -> Gemini -> OpenAI
    try {
      const resultText = await this.callModel(`${prompt}\n\nCode Diff:\n\n${diff}`);
      return this.cleanJsonResponse(resultText);
    } catch (error) {
      this.logger.error(`AI Review Failed: ${error.message}`);
      throw error;
    }
  }

  async callModel(prompt: string, model?: string): Promise<string> {
    const providers = [
      { name: 'gemini', client: this.genAI, modelStr: 'gemini-1.5-pro', call: (p: string) => this.callGemini(model || 'gemini-1.5-pro', p) },
      { name: 'together', client: this.together, modelStr: 'mistralai/Mixtral-8x7B-Instruct-v0.1', call: (p: string) => this.callOpenAICompatible(this.together, model || 'mistralai/Mixtral-8x7B-Instruct-v0.1', p) },
      { name: 'openai', client: this.openai, modelStr: 'gpt-4o-mini', call: (p: string) => this.callOpenAICompatible(this.openai, model || 'gpt-4o-mini', p) }
    ];

    let lastError: Error | null = null;

    for (const provider of providers) {
      if (provider.client) {
        try {
          this.logger.log(`Attempting AI generation with provider: ${provider.name}`);
          const result = await provider.call(prompt);
          this.logger.log(`Successfully generated review using ${provider.name}`);
          return result;
        } catch (error) {
          this.logger.warn(`Provider ${provider.name} failed: ${error.message}. Trying next fallback...`);
          lastError = error;
        }
      }
    }

    this.logger.error('All configured AI providers failed.');
    const errorMsg = lastError?.message || 'No providers configured.';
    if (errorMsg.includes('429') || errorMsg.includes('quota')) {
      throw new Error(`AI QUOTA EXCEEDED: The system is unable to process the review because the AI provider limits have been reached. Details: ${errorMsg}`);
    }
    throw new Error(`AI_FAILURE: All AI providers failed to respond. Last error: ${errorMsg}`);
  }

  private cleanJsonResponse(jsonString: string): any {
    try {
      const cleanedString = jsonString.replace(/^```json\s*|\s*```$/g, '').trim();
      return JSON.parse(cleanedString);
    } catch (error) {
      this.logger.error(`Failed to parse JSON: ${error.message}`);
      return { reviewMarkdown: jsonString }; // Fallback to raw text if JSON fails
    }
  }

  private async callOpenAICompatible(client: OpenAI, model: string, prompt: string): Promise<string> {
    const response = await client.chat.completions.create({
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.2,
    });
    return response.choices[0].message.content || '';
  }

  private async callGemini(modelName: string, prompt: string): Promise<string> {
    const model = this.genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  }

  async callOllama(prompt: string, model: string = 'llama3'): Promise<string> {
    const url = this.configService.get<string>('OLLAMA_URL') || 'http://localhost:11434/api/generate';
    try {
      const response = await axios.post(url, {
        model,
        prompt,
        stream: false,
      });
      return response.data.response;
    } catch (error) {
      this.logger.error(`Ollama Call Failed: ${error.message}`);
      throw error;
    }
  }
}
