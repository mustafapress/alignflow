import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import mongoose from 'mongoose';
import '@/models/Board'; // Register all related models
import '@/models/List';
import '@/models/Card';

export async function PATCH(req, { params }) {
  try {
    await dbConnect();
    const { listId } = params;
    const { newTitle } = await req.json();

    if (!newTitle) {
      return NextResponse.json({ message: 'New title is required' }, { status: 400 });
    }

    const ListModel = mongoose.models.List;
    await ListModel.findByIdAndUpdate(listId, { title: newTitle });

    return NextResponse.json({ success: true, message: 'List title updated.' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await dbConnect();
    const { listId } = params;

    const ListModel = mongoose.models.List;
    const CardModel = mongoose.models.Card;
    const BoardModel = mongoose.models.Board;

    const listToDelete = await ListModel.findById(listId);
    if (!listToDelete) {
      return NextResponse.json({ message: 'List not found' }, { status: 404 });
    }

    await CardModel.deleteMany({ list: listId });
    await BoardModel.findByIdAndUpdate(listToDelete.board, { $pull: { lists: listId } });
    await ListModel.findByIdAndDelete(listId);

    return NextResponse.json({ success: true, message: 'List and its cards deleted.' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}