
import React from 'react';
import { Element } from '../types';

interface ElementBadgeProps {
  element: Element;
  onClick?: () => void;
  className?: string;
  isNew?: boolean;
}

const ElementBadge: React.FC<ElementBadgeProps> = ({ element, onClick, className = "", isNew = false }) => {
  return (
    <div 
      onClick={onClick}
      className={`
        element-card relative cursor-pointer flex flex-col items-center justify-center 
        p-4 rounded-2xl shadow-lg border border-white/5
        bg-white/[0.03] backdrop-blur-md select-none group
        active:scale-90 active:bg-white/[0.08]
        ${className}
      `}
    >
      {isNew && (
        <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-[9px] font-black px-2 py-0.5 rounded-full shadow-lg shadow-yellow-500/40 z-10 animate-bounce">
          NEW
        </span>
      )}
      <div className={`w-14 h-14 flex items-center justify-center rounded-2xl text-3xl mb-2 transition-transform duration-300 group-hover:scale-110 ${element.color} bg-opacity-10 group-hover:bg-opacity-20`}>
        {element.emoji}
      </div>
      <span className="text-[10px] font-bold text-slate-300 group-hover:text-white text-center uppercase tracking-wider truncate w-full">
        {element.name}
      </span>
    </div>
  );
};

export default ElementBadge;
