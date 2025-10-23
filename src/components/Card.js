"use client";

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';


export default function Card({ card, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: card._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleDelete = (e) => {
    e.stopPropagation(); 
    onDelete(card._id);
  };

  return (
    // Add the "break-words" class to this line
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners} 
      className="bg-white p-2 mb-2 rounded shadow-sm relative group hover:shadow-md hover:-translate-y-1 transition-all duration-200 break-words"
    >
      {card.content}
      <button 
        onPointerDown={handleDelete} 
        className="absolute top-2 right-2 w-6 h-6 bg-red-400 rounded-full flex items-center justify-center opacity-90 group-hover:opacity-100 hover:bg-red-500 hover:text-white red transition-opacity"
      >
        &times;
      </button>

    </div>
  );
}