// app/api/generate/action.ts
'use server';
import { auth } from '@/lib/auth';
import { generateImageWithOpenAI } from '@/lib/ai';
import { supabase } from '@/lib/db';

export async function generateImage({ prompt, style }: { prompt: string; style: string }) {
  const session = await auth();
  if (!session || session.user.credits < 1) throw new Error('Insufficient credits');

  // Enhance prompt with style (e.g., add "in MrBeast style")
  const enhancedPrompt = `${prompt} in ${style} style, high CTR thumbnail`;

  // Call OpenAI DALL-E
  const imageUrl = await generateImageWithOpenAI(enhancedPrompt);

  // Upload to Cloudinary
  const uploadedUrl = await uploadToCloudinary(imageUrl);

  // Deduct credit and save project
  await supabase.from('users').update({ credits: session.user.credits - 1 }).eq('id', session.user.id);
  const { data } = await supabase.from('projects').insert({
    user_id: session.user.id,
    thumbnail: uploadedUrl,
    prompt,
    style,
  });

  return { url: uploadedUrl, projectId: data[0].id };
}