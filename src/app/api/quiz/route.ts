import { NextResponse } from 'next/server';
import { createQuiz } from '@/lib/storage';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { creatorName, title, questions, reward } = body;

    if (!creatorName || !title || !questions || !reward) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const quizId = createQuiz({
      creatorName,
      title,
      questions,
      reward,
    });

    return NextResponse.json({ id: quizId, success: true });
  } catch (error) {
    console.error('Error creating quiz:', error);
    return NextResponse.json(
      { error: 'Failed to create quiz' },
      { status: 500 }
    );
  }
}

