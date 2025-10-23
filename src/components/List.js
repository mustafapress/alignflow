"use client";

import { useState } from 'react';
import { useSortable, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { motion, AnimatePresence } from 'framer-motion'; // Import motion components
import Card from './Card';

export default function List({ list, onAddCard, onCardDelete, onListTitleChange, onListDelete }) {
  const { setNodeRef } = useSortable({ id: list._id });
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [listTitle, setListTitle] = useState(list.title);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardContent, setNewCardContent] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleAddCard = () => { if (newCardContent.trim() !== '') { onAddCard(list._id, newCardContent); setNewCardContent(''); setIsAddingCard(false); } };
  const handleTitleSave = () => { if (listTitle.trim() !== '' && listTitle !== list.title) { onListTitleChange(list._id, listTitle); } setIsEditingTitle(false); };
  const handleTitleKeyDown = (e) => { if (e.key === 'Enter') { handleTitleSave(); } else if (e.key === 'Escape') { setListTitle(list.title); setIsEditingTitle(false); } };

  return (
    <div ref={setNodeRef} className="bg-amber-100 rounded-lg p-2 flex flex-col shadow-sm">
      <div className="flex justify-between items-center mb-2">
        {isEditingTitle ? (<input type="text" value={listTitle} onChange={(e) => setListTitle(e.target.value)} onBlur={handleTitleSave} onKeyDown={handleTitleKeyDown} className="font-bold w-full border border-blue-400 rounded px-1" autoFocus />) : (<h2 onClick={() => setIsEditingTitle(true)} className="font-bold text-gray-800 cursor-pointer flex-grow">{list.title}</h2>)}
        <div className="flex items-center shrink-0">
          <button onClick={() => setIsAddingCard(true)} className="hover:bg-blue-300 bg-amber-300 p-1 rounded-full w-6 h-6 flex items-center justify-center mr-1 transition-colors">+</button>
          <div className="relative">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="hover:bg-gray-300  bg-gray-100 p-1 rounded-full w-6 h-6 flex items-center justify-center transition-colors">...</button>
            {isMenuOpen && (<div className="absolute right-5 mt-2 w-48 bg-white rounded-md shadow-lg z-10"><button onClick={() => { onListDelete(list._id); setIsMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Delete this list</button></div>)}
          </div>
        </div>
      </div>
      <div className="flex-grow">
        <SortableContext items={list.cards.map(card => card._id)} strategy={verticalListSortingStrategy}>
          <div className="min-h-[20px]">
            {isAddingCard && (<div className="mb-2"><textarea className="w-full p-2 rounded border" placeholder="Enter a title..." value={newCardContent} onChange={(e) => setNewCardContent(e.target.value)} autoFocus /><div className="mt-2"><button onClick={handleAddCard} className="bg-blue-500 text-white px-4 py-1 rounded">Add</button><button onClick={() => setIsAddingCard(false)} className="ml-2 text-gray-600">Cancel</button></div></div>)}
            
            {/* Wrap the card list in AnimatePresence */}
            <AnimatePresence>
              {list.cards.length > 0 ? (
                list.cards.map(card => (
                  // Wrap each Card in a motion.div
                  <motion.div
                    key={card._id}
                    layout // Animates reordering when a card is deleted
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0, margin: 0, padding: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card card={card} onDelete={onCardDelete} />
                  </motion.div>
                ))
              ) : (
                !isAddingCard && <div className="text-gray-500 p-2 text-sm">No tasks in this list.</div>
              )}
            </AnimatePresence>
          </div>
        </SortableContext>
      </div>
    </div>
  );
}