import { NextResponse } from 'next/server';
import { getQuiz } from '@/lib/storage';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const quiz = getQuiz(id);

    if (!quiz) {
      return NextResponse.json(
        { error: 'Quiz not found' },
        { status: 404 }
      );
    }

    // Don't send the reward content to the client until they pass
    const { reward, attempts, ...safeQuiz } = quiz;
    
    return NextResponse.json({
      ...safeQuiz,
      reward: { type: reward.type, content: '' },
      attempts: {}, // Don't send attempts to client
    });
  } catch (error) {
    console.error('Error fetching quiz:', error);
    return NextResponse.json(
      { error: 'Failed to fetch quiz' },
      { status: 500 }
    );
  }
}

