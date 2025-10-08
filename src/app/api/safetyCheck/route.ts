import { NextRequest, NextResponse } from 'next/server';

import { toxicWords } from '@/lib/toxic-words';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    const lowerCaseText = text.toLowerCase();

    // Check for profanity
    const hasProfanity = toxicWords.some(word => lowerCaseText.includes(word));
    if (hasProfanity) {
      return NextResponse.json({ isSafe: false, message: 'Contains profanity' });
    }

    // Check for insults
    const hasInsult = toxicWords.some(word => lowerCaseText.includes(`you are ${word}`));
    if (hasInsult) {
      return NextResponse.json({ isSafe: false, message: 'Contains an insult' });
    }

    return NextResponse.json({ isSafe: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}