
import { NextRequest, NextResponse } from 'next/server';
import { toxicWords } from '@/lib/toxic-words';

const racistTropes = ['black people and monkeys'];

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    const lowerCaseText = text.toLowerCase();

    // Check for profanity
    const hasProfanity = toxicWords.some(word => lowerCaseText.includes(word));
    if (hasProfanity) {
      return NextResponse.json({ riskLevel: 'high', message: 'Contains profanity' });
    }

    // Check for insults
    const hasInsult = toxicWords.some(word => lowerCaseText.includes(`you are ${word}`));
    if (hasInsult) {
      return NextResponse.json({ riskLevel: 'medium', message: 'Contains an insult' });
    }

    // Check for racist tropes
    const hasRacistTrope = racistTropes.some(trope => lowerCaseText.includes(trope));
    if (hasRacistTrope) {
      return NextResponse.json({ riskLevel: 'high', message: 'Contains a racist trope' });
    }

    return NextResponse.json({ riskLevel: 'none' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
