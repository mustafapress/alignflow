"use client";

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { DndContext, DragOverlay, closestCenter } from '@dnd-kit/core';
import toast from 'react-hot-toast';
import List from '@/components/List';
import Card from '@/components/Card';

const createDefaultGuestBoard = () => ({
  _id: 'guest-board',
  title: 'My Guest Board',
  lists: [
    { _id: 'guest-list-1', title: 'To Do', cards: [{ _id: 'guest-card-1', content: 'Try adding a new card!' }] },
    { _id: 'guest-list-2', title: 'In Progress', cards: [] },
    { _id: 'guest-list-3', title: 'Done', cards: [{ _id: 'guest-card-2', content: 'Explore AlignFlow' }] },
  ],
});

export default function Home() { 
  const { data: session } = useSession();
  const [board, setBoard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCard, setActiveCard] = useState(null);
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');

  useEffect(() => {
    const loadBoardData = async () => {
      setIsLoading(true);
      if (session) {
        try { const res = await fetch('/api/boards'); const data = await res.json(); if (data.success) { setBoard(data.data[0]); } } catch (error) { console.error("Failed to fetch board:", error); }
      } else {
        const guestBoard = localStorage.getItem('guestBoard');
        if (guestBoard) { setBoard(JSON.parse(guestBoard)); } else { setBoard(createDefaultGuestBoard()); }
      }
      setIsLoading(false);
    };
    loadBoardData();
  }, [session]);

  useEffect(() => {
    if (!session && board) {
      localStorage.setItem('guestBoard', JSON.stringify(board));
    }
  }, [board, session]);

  const addCardToList = async (listId, cardContent) => {
    const optimisticCard = { _id: `temp-card-${Date.now()}`, content: cardContent, list: listId };
    setBoard(prev => ({ ...prev, lists: prev.lists.map(l => (l._id === listId ? { ...l, cards: [optimisticCard, ...l.cards] } : l)) }));
    if (session) {
      try {
        const res = await fetch('/api/cards', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: cardContent, listId }) });
        const result = await res.json();
        if (result.success) {
          setBoard(prev => ({ ...prev, lists: prev.lists.map(l => (l._id === listId ? { ...l, cards: l.cards.map(c => c._id === optimisticCard._id ? result.data : c) } : l)) }));
          toast.success('Card created!');
        } else { toast.error('Failed to create card.'); }
      } catch (error) { toast.error('Failed to create card.'); }
    } else { toast.success('Card created!'); }
  };
  
  const handleAddList = async () => {
    if (newListTitle.trim() !== '') {
      const optimisticList = { _id: `temp-${Date.now()}`, title: newListTitle, cards: [] };
      setBoard(prev => ({ ...prev, lists: [...prev.lists, optimisticList] }));
      setNewListTitle(''); setIsAddingList(false);
      if (session) {
        try {
          const res = await fetch('/api/lists', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: newListTitle, boardId: board._id }) });
          const result = await res.json();
          if (result.success) {
            setBoard(prev => ({ ...prev, lists: prev.lists.map(l => l._id === optimisticList._id ? result.data : l) }));
            toast.success('List created!');
          } else { toast.error('Failed to create list.'); }
        } catch (error) { toast.error('Failed to create list.'); }
      } else { toast.success('List created!'); }
    }
  };

  const handleDragStart = (event) => { const { active } = event; const card = board.lists.flatMap(l => l.cards).find(c => c._id === active.id); setActiveCard(card); };
  
  const handleDragEnd = async (event) => {
    setActiveCard(null);
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldList = board.lists.find(l => l.cards.some(c => c._id === active.id));
    const targetList = board.lists.find(l => l._id === over.id || l.cards.some(c => c._id === over.id));
    if (!oldList || !targetList || oldList._id === targetList._id) return;

    setBoard(prev => {
      const activeCardData = oldList.cards.find(c => c._id === active.id);
      if (!activeCardData) return prev;
      const newLists = prev.lists.map(l => ({ ...l, cards: [...l.cards] }));
      const oldListIndex = newLists.findIndex(l => l._id === oldList._id);
      const newListIndex = newLists.findIndex(l => l._id === targetList._id);
      newLists[oldListIndex].cards = newLists[oldListIndex].cards.filter(c => c._id !== active.id);
      const overCardIndex = targetList.cards.findIndex(c => c._id === over.id);
      const newCardIndex = overCardIndex !== -1 ? overCardIndex : targetList.cards.length;
      newLists[newListIndex].cards.splice(newCardIndex, 0, activeCardData);
      return { ...prev, lists: newLists };
    });

    if (session) {
      try {
        const res = await fetch(`/api/cards/${active.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ newListId: targetList._id, oldListId: oldList._id }) });
        if (res.ok) { toast.success('Card moved!'); }
      } catch (error) { console.error("Failed to update card position:", error); }
    } else { toast.success('Card moved!'); }
  };
  
  const deleteCard = async (cardIdToDelete) => {
    const originalBoard = board;
    const cardToDelete = originalBoard.lists.flatMap(l => l.cards).find(c => c._id === cardIdToDelete);
    setBoard(prev => ({ ...prev, lists: prev.lists.map(l => ({ ...l, cards: l.cards.filter(c => c._id !== cardIdToDelete) })) }));
    toast((t) => (<span>Card "<b>{(cardToDelete?.content || '').substring(0, 20)}...</b>&quot; deleted. <button className="ml-2 bg-blue-500 text-white text-xs py-1 px-2 rounded" onClick={() => { setBoard(originalBoard); toast.dismiss(t.id); }}>Undo</button></span>), { duration: 6000 });
    if (session) {
      try { await fetch(`/api/cards/${cardIdToDelete}`, { method: 'DELETE' }); }
      catch (error) { setBoard(originalBoard); toast.error('Failed to delete card.'); }
    }
  };
  
  const updateListTitle = async (listId, newTitle) => {
    setBoard(prev => ({ ...prev, lists: prev.lists.map(l => (l._id === listId ? { ...l, title: newTitle } : l)) }));
    if (session) {
      try {
        const res = await fetch(`/api/lists/${listId}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ newTitle }) });
        if (res.ok) { toast.success('List title updated!'); }
      } catch (error) { console.error("Failed to update list title:", error); }
    } else { toast.success('List title updated!'); }
  };
  
  const deleteList = async (listIdToDelete) => {
    const originalLists = board.lists;
    const listToDelete = originalLists.find(l => l._id === listIdToDelete);
    setBoard(prev => ({ ...prev, lists: prev.lists.filter(l => l._id !== listIdToDelete) }));
    toast((t) => (<span>List "<b>{listToDelete?.title || ''}</b>&quot; deleted. <button className="ml-4 bg-blue-500 text-white text-xs py-1 px-2 rounded" onClick={() => { setBoard(prev => ({ ...prev, lists: originalLists })); toast.dismiss(t.id); }}>Undo</button></span>), { duration: 6000 });
    if (session) {
      try { await fetch(`/api/lists/${listIdToDelete}`, { method: 'DELETE' }); }
      catch (error) { setBoard(prev => ({ ...prev, lists: originalLists })); toast.error('Failed to delete list.'); }
    }
  };

  if (isLoading) { return <div className="p-8 text-center">Loading...</div>; }
  if (!board) { return <div className="p-8 text-center">Could not load board. Please try logging in or continue as a guest.</div>; }

  return (
    <DndContext collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <main className=" min-h-[calc(100dvh_-_97px)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
          {board.lists.map(list => (<List key={list._id} list={list} onAddCard={addCardToList} onCardDelete={deleteCard} onListTitleChange={updateListTitle} onListDelete={deleteList} />))}
          <div>
            {isAddingList ? (<div className="bg-gray-200 p-2 rounded-lg"><input type="text" className="w-full p-2 rounded border" placeholder="Enter list title..." value={newListTitle} onChange={(e) => setNewListTitle(e.target.value)} autoFocus /><div className="mt-2"><button onClick={handleAddList} className="bg-blue-500 text-white px-4 py-1 rounded">Add list</button><button onClick={() => setIsAddingList(false)} className="ml-2 text-gray-600">Cancel</button></div></div>) : (<button onClick={() => setIsAddingList(true)} className="w-full bg-white/50 hover:bg-white/70 p-2 rounded-lg text-left">+ Add another list</button>)}
          </div>
        </div>
      </main>
      <DragOverlay>{activeCard ? <Card card={activeCard} /> : null}</DragOverlay>
    </DndContext>
  );
}