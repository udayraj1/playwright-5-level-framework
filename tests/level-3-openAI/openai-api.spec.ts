
import 'dotenv/config';
import { test, expect } from '@playwright/test';
import OpenAI from 'openai';

test('OpenAI API responds', async () => {

  const apiKey = process.env.OPENAI_API_KEY;

  test.skip(!apiKey, 'OPENAI_API_KEY not set');

  const client = new OpenAI({
    apiKey: apiKey!
  });

  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL || 'gpt-6-luna',
    input: 'Explain Playwright auto-waiting in exactly 2 sentences.',
    reasoning: { effort: 'low' },
    max_output_tokens: 300,
  });

  console.log('STATUS:', response.status);
  console.log('AI RESPONSE:', response.output_text);

  expect(response.status).toBe('completed');
  expect(response.output_text.trim().length).toBeGreaterThan(20);

});
