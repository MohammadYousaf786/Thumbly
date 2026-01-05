import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateImageWithOpenAI(prompt: string): Promise<string> {
  const response = await openai.images.generate({
    prompt,
    n: 1,
    size: '1024x1024',
  });
  return response.data[0].url;
}