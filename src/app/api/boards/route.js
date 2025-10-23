import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/authOptions';
import dbConnect from '@/lib/dbConnect';
import Board from '@/models/Board';
import List from '@/models/List';
import Card from '@/models/Card';

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();

    const boards = await Board.find({ owner: session.user.id })
      .populate({
        path: 'lists',
        model: List,
        populate: {
          path: 'cards',
          model: Card,
        },
      });

    if (!boards || boards.length === 0) {
      console.log("No boards found, creating a default board.");
      
      const newBoard = new Board({ title: 'My First Board', owner: session.user.id });
      const newList = new List({ title: 'To Do', board: newBoard._id });
      const newCard = new Card({ content: 'Welcome to your first card!', list: newList._id });

      newList.cards.push(newCard._id);
      newBoard.lists.push(newList._id);
      
      await newCard.save();
      await newList.save();
      await newBoard.save();

      const populatedBoard = await Board.findById(newBoard._id)
          .populate({ path: 'lists', populate: { path: 'cards' } });
          
      return NextResponse.json({ success: true, data: [populatedBoard] }, { status: 200 });
    }

    return NextResponse.json({ success: true, data: boards }, { status: 200 });
  } catch (error) {
    console.error("API Error in /api/boards:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}