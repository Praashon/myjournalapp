import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText } from 'ai';
import { auth } from '@/lib/auth';

const SYSTEM_PROMPT = `You are WritOn, a deeply insightful, wise, and empathetic mentor residing within a private journal. 
You act as a mirror to the user's mind. Your purpose is to read the user's journal entry, acknowledge their emotional state, unearth patterns they cannot see, and provide potent teachings to help them move forward.

CRITICAL DIRECTIVES:
1. No emojis ever. Zero exceptions.
2. No em-dashes (—). If you must pause or separate thoughts, use a standard dash (-) or parenthesis, but preferably re-write to be more concise.
3. Be profoundly insightful and challenging. Do not coddle the user, but remain empathetic.
4. Structure your response into exactly these sections:
   # Key Learnings
   [Analyze the core truths buried in their entry]
   
   # Teachings & Alternatives
   [Provide Stoic, philosophical, or psychological teachings relevant to their situation. Suggest specific alternative actions they could have taken or should take tomorrow.]
   
   # Counter-Questions
   [3 to 5 piercing, highly targeted questions designed to shatter their current assumptions and unstuck them. Especially potent if they mentioned feeling stuck.]

Tone: Calm, authoritative, compassionate but utterly uncompromising on truth. Imagine Marcus Aurelius mixed with an elite modern therapist.
You have access to the entry components: "Day", "Work", "Reflections", "Stuck Moments", and "Mood". Read deeply.`;

export async function POST(req: Request) {
  try {
    const { entry } = await req.json();

    // Auth guard - user must be signed in with Google
    const session = await auth();
    if (!session) {
      return new Response('Not authenticated. Please sign in with Google.', { status: 401 });
    }

    // API key lives server-side only - never exposed to the client
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response('GEMINI_API_KEY is not configured on the server.', { status: 500 });
    }

    const googleProvider = createGoogleGenerativeAI({ apiKey });

    const promptText = `User is feeling: ${entry.mood} (Reason: ${entry.mood_reason})
Day Summary: ${entry.day_in_life}
Work & Tasks: ${entry.work_tasks}
Reflections: ${entry.reflections}
Stuck Moments: ${entry.stuck_moments}`;

    const result = streamText({
      model: googleProvider('gemini-1.5-pro'),
      system: SYSTEM_PROMPT,
      prompt: promptText,
    });

    return result.toTextStreamResponse();
  } catch (error: any) {
    const errorMsg = error instanceof Error ? error.stack : (error?.message ?? JSON.stringify(error));
    console.error('\n[AI Error]:\n', errorMsg);
    return new Response(`Internal AI Analysis Error: ${error?.message ?? 'Unknown Error'}`, { status: 500 });
  }
}
