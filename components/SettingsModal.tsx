
import React from 'react';
import { GameSettings, SidebarPosition } from '../types';

interface SettingsModalProps {
  settings: GameSettings;
  onUpdate: (newSettings: GameSettings) => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ settings, onUpdate, onClose }) => {
  const caps = [100, 250, 500, 1000, 2000];
  const positions: { id: SidebarPosition; icon: string }[] = [
    { id: 'left', icon: 'fa-align-left' },
    { id: 'right', icon: 'fa-align-right' },
    { id: 'top', icon: 'fa-align-justify rotate-90' },
    { id: 'bottom', icon: 'fa-align-justify rotate-90' },
  ];

  const themes: { id: GameSettings['theme']; label: string; color: string }[] = [
    { id: 'solar', label: 'Solar', color: 'bg-yellow-500' },
    { id: 'glacier', label: 'Glacier', color: 'bg-cyan-500' },
    { id: 'nebula', label: 'Nebula', color: 'bg-purple-500' },
    { id: 'forest', label: 'Forest', color: 'bg-emerald-500' },
    { id: 'void', label: 'Void', color: 'bg-slate-200' },
  ];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-2xl">
      <div className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-8 max-w-lg w-full shadow-[0_0_60px_rgba(0,0,0,0.5)] transform animate-pop overflow-y-auto max-h-[90vh] custom-scrollbar">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white">
              <i className="fas fa-cog text-xl"></i>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight uppercase">Mind Config</h1>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="space-y-10">
          {/* Discovery Capacity */}
          <div>
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4 block">
              Discovery Capacity
            </label>
            <div className="grid grid-cols-3 gap-2">
              {caps.map((cap) => (
                <button
                  key={cap}
                  onClick={() => onUpdate({ ...settings, discoveryCap: cap })}
                  className={`
                    py-3 rounded-xl border text-xs font-bold transition-all
                    ${settings.discoveryCap === cap 
                      ? 'bg-white border-white text-black shadow-lg shadow-white/10' 
                      : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                    }
                  `}
                >
                  {cap}
                </button>
              ))}
              <button
                onClick={() => onUpdate({ ...settings, discoveryCap: 9999 })}
                className={`
                  py-3 rounded-xl border text-xs font-bold transition-all
                  ${settings.discoveryCap > 2000 
                    ? 'bg-white border-white text-black shadow-lg shadow-white/10' 
                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                  }
                `}
              >
                ∞
              </button>
            </div>
          </div>

          {/* Theme Selection */}
          <div>
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4 block">
              Neural Aesthetic (Theme)
            </label>
            <div className="grid grid-cols-5 gap-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => onUpdate({ ...settings, theme: t.id })}
                  className={`
                    flex flex-col items-center gap-2 p-2 rounded-xl border transition-all
                    ${settings.theme === t.id ? 'border-white bg-white/10' : 'border-white/5 bg-white/5 hover:bg-white/10'}
                  `}
                >
                  <div className={`w-full aspect-square rounded-lg ${t.color}`}></div>
                  <span className="text-[9px] font-bold uppercase tracking-widest">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sidebar Position */}
          <div>
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4 block">
              Interface Orientation
            </label>
            <div className="grid grid-cols-4 gap-2">
              {positions.map((pos) => (
                <button
                  key={pos.id}
                  onClick={() => onUpdate({ ...settings, sidebarPosition: pos.id })}
                  className={`
                    py-4 rounded-xl border flex flex-col items-center gap-2 transition-all
                    ${settings.sidebarPosition === pos.id 
                      ? 'bg-white border-white text-black' 
                      : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                    }
                  `}
                >
                  <i className={`fas ${pos.icon} text-lg`}></i>
                  <span className="text-[9px] font-black uppercase tracking-widest">{pos.id}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-10 py-5 bg-white text-black font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:opacity-90 transition-all active:scale-95 shadow-xl"
        >
          Confirm Changes
        </button>
      </div>
    </div>
  );
};

export default SettingsModal;
