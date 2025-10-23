import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import mongoose from 'mongoose';
import '@/models/Card'; // Ensures Card model is registered
import '@/models/List'; // Ensures List model is registered

// This function handles updating a card (e.g., when it moves)
export async function PATCH(req, { params }) {
  try {
    await dbConnect();
    const { cardId } = params;
    const { newListId, oldListId } = await req.json();

    if (!newListId || !oldListId) {
      return NextResponse.json({ message: 'List IDs are required' }, { status: 400 });
    }
    
    const CardModel = mongoose.models.Card;
    const ListModel = mongoose.models.List;

    await CardModel.findByIdAndUpdate(cardId, { list: newListId });
    await ListModel.findByIdAndUpdate(oldListId, { $pull: { cards: cardId } });
    await ListModel.findByIdAndUpdate(newListId, { $push: { cards: cardId } });

    return NextResponse.json({ success: true, message: 'Card position updated.' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// This function handles deleting a card
export async function DELETE(req, { params }) {
  try {
    await dbConnect();
    const { cardId } = params;

    const CardModel = mongoose.models.Card;
    const ListModel = mongoose.models.List;

    const cardToDelete = await CardModel.findById(cardId);
    if (!cardToDelete) {
      return NextResponse.json({ message: 'Card not found' }, { status: 404 });
    }
    const listId = cardToDelete.list;

    await ListModel.findByIdAndUpdate(listId, { $pull: { cards: cardId } });
    await CardModel.findByIdAndDelete(cardId);

    return NextResponse.json({ success: true, message: 'Card deleted.' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}