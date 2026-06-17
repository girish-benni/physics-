import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockGenerateContent = vi.fn();

vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: class {
      models = {
        generateContent: mockGenerateContent,
      };
    },
  };
});

describe('geminiService', () => {
  beforeEach(() => {
    vi.resetModules();
    mockGenerateContent.mockReset();
  });

  it('returns fallback message when API_KEY is not set', async () => {
    vi.stubEnv('API_KEY', '');
    const { generateGeminiResponse } = await import(
      '../services/geminiService'
    );
    const result = await generateGeminiResponse('test prompt');
    expect(result).toContain('not configured');
  });

  it('returns API response text on success', async () => {
    vi.stubEnv('API_KEY', 'test-key');
    mockGenerateContent.mockResolvedValueOnce({ text: 'AI response text' });

    const { generateGeminiResponse } = await import(
      '../services/geminiService'
    );
    const result = await generateGeminiResponse('explain physics');
    expect(result).toBe('AI response text');
  });

  it('returns error message when API call throws Error', async () => {
    vi.stubEnv('API_KEY', 'test-key');
    mockGenerateContent.mockRejectedValueOnce(new Error('network failure'));

    const { generateGeminiResponse } = await import(
      '../services/geminiService'
    );
    const result = await generateGeminiResponse('test');
    expect(result).toContain('network failure');
  });

  it('returns generic error message when API throws non-Error', async () => {
    vi.stubEnv('API_KEY', 'test-key');
    mockGenerateContent.mockRejectedValueOnce('string error');

    const { generateGeminiResponse } = await import(
      '../services/geminiService'
    );
    const result = await generateGeminiResponse('test');
    expect(result).toContain('unknown error');
  });
});
