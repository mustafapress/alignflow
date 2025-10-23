import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/authOptions';
import dbConnect from '@/lib/dbConnect';
import Card from '@/models/Card';
import List from '@/models/List';

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();

    // Get the content and listId from the request body
    const { content, listId } = await req.json();

    if (!content || !listId) {
      return NextResponse.json({ message: 'Content and List ID are required' }, { status: 400 });
    }

    // 1. Create the new card
    const newCard = new Card({
      content,
      list: listId,
    });
    await newCard.save();

    // 2. Add the new card's ID to the parent list's 'cards' array
    await List.findByIdAndUpdate(listId, { $push: { cards: newCard._id } });

    return NextResponse.json({ success: true, data: newCard }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}