import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/authOptions';
import dbConnect from '@/lib/dbConnect';
import List from '@/models/List';
import Board from '@/models/Board';

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();

    // Get the title and boardId from the request body
    const { title, boardId } = await req.json();

    if (!title || !boardId) {
      return NextResponse.json({ message: 'Title and Board ID are required' }, { status: 400 });
    }

    // 1. Create the new list
    const newList = new List({
      title,
      board: boardId,
    });
    await newList.save();

    // 2. Add the new list's ID to the parent board's 'lists' array
    await Board.findByIdAndUpdate(boardId, { $push: { lists: newList._id } });

    return NextResponse.json({ success: true, data: newList }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}