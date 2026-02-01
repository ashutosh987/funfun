import { NextResponse } from 'next/server';
import { submitQuizAttempt, getQuiz } from '@/lib/storage';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { answers, participantName } = body;

    if (!answers || !participantName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const result = submitQuizAttempt(id, answers, participantName);
    
    // Only send reward if they passed
    let reward = null;
    if (result.passed) {
      const quiz = getQuiz(id);
      reward = quiz?.reward;
    }

    return NextResponse.json({ ...result, reward });
  } catch (error) {
    console.error('Error submitting quiz:', error);
    return NextResponse.json(
      { error: 'Failed to submit quiz' },
      { status: 500 }
    );
  }
}

