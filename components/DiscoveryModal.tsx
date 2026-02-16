
import React from 'react';
import { Element, AlchemicalLore } from '../types';

interface DiscoveryModalProps {
  element: Element;
  lore: AlchemicalLore | null;
  onClose: () => void;
}

const DiscoveryModal: React.FC<DiscoveryModalProps> = ({ element, lore, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-xl">
      <div className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-10 max-w-md w-full shadow-[0_0_50px_rgba(0,0,0,0.5)] text-center transform animate-pop">
        <div className="mb-8 flex justify-center">
          <div className={`w-32 h-32 rounded-[2rem] ${element.color} bg-opacity-20 border-2 border-white/5 flex items-center justify-center text-7xl shadow-2xl floating`}>
            {element.emoji}
          </div>
        </div>
        
        <div className="space-y-1 mb-8">
          <h2 className="text-yellow-500 text-[10px] font-black uppercase tracking-[0.3em]">New Manifestation</h2>
          <h1 className="text-5xl font-black text-white tracking-tighter">{element.name}</h1>
        </div>
        
        <div className="bg-white/5 rounded-3xl p-8 mb-10 border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent"></div>
          {lore ? (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
              <p className="text-slate-300 italic text-lg mb-6 leading-relaxed font-medium">"{lore.description}"</p>
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-black/30 rounded-full border border-white/5">
                <i className="fas fa-sparkles text-yellow-500 text-xs"></i>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{lore.fact}</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 py-6">
              <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-700 border-t-yellow-500"></div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Extracting Insight...</p>
            </div>
          )}
        </div>
        
        <button 
          onClick={onClose}
          className="w-full py-5 bg-gradient-to-br from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 text-black font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition-all shadow-xl shadow-yellow-500/20 active:scale-95"
        >
          Absorb Thought
        </button>
      </div>
    </div>
  );
};

export default DiscoveryModal;
