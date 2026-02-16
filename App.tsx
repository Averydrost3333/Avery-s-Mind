
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Element, WorkspaceItem, AlchemicalLore, GameSettings } from './types';
import { ALL_ELEMENTS, COMBINATIONS } from './constants/elements';
import ElementBadge from './components/ElementBadge';
import DiscoveryModal from './components/DiscoveryModal';
import SettingsModal from './components/SettingsModal';
import { getAlchemicalLore, getDynamicCombination } from './services/geminiService';

const THEMES = {
  solar: {
    gradient: 'from-yellow-200 via-yellow-400 to-orange-500',
    accent: 'text-yellow-500',
    accentBg: 'bg-yellow-500',
    ring: 'focus:ring-yellow-500/20',
    glow: 'shadow-yellow-500/20'
  },
  glacier: {
    gradient: 'from-cyan-200 via-cyan-400 to-blue-500',
    accent: 'text-cyan-400',
    accentBg: 'bg-cyan-500',
    ring: 'focus:ring-cyan-500/20',
    glow: 'shadow-cyan-500/20'
  },
  nebula: {
    gradient: 'from-purple-300 via-indigo-400 to-indigo-600',
    accent: 'text-purple-400',
    accentBg: 'bg-purple-500',
    ring: 'focus:ring-purple-500/20',
    glow: 'shadow-purple-500/20'
  },
  forest: {
    gradient: 'from-emerald-200 via-emerald-400 to-green-600',
    accent: 'text-emerald-400',
    accentBg: 'bg-emerald-500',
    ring: 'focus:ring-emerald-500/20',
    glow: 'shadow-emerald-500/20'
  },
  void: {
    gradient: 'from-slate-200 via-slate-400 to-slate-600',
    accent: 'text-slate-300',
    accentBg: 'bg-slate-400',
    ring: 'focus:ring-slate-500/20',
    glow: 'shadow-slate-500/20'
  }
};

const App: React.FC = () => {
  const [unlockedIds, setUnlockedIds] = useState<Set<string>>(new Set(['air', 'earth', 'fire', 'water']));
  const [dynamicElements, setDynamicElements] = useState<Record<string, Element>>({});
  const [workspace, setWorkspace] = useState<WorkspaceItem[]>([]);
  const [draggedItem, setDraggedItem] = useState<WorkspaceItem | null>(null);
  const [newDiscovery, setNewDiscovery] = useState<Element | null>(null);
  const [currentLore, setCurrentLore] = useState<AlchemicalLore | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFusing, setIsFusing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<GameSettings>({ 
    discoveryCap: 500, 
    theme: 'solar', 
    sidebarPosition: 'left' 
  });
  const [particles, setParticles] = useState<{ id: string; x: number; y: number; tx: number; ty: number; color: string }[]>([]);

  const workspaceRef = useRef<HTMLDivElement>(null);
  const activeTheme = THEMES[settings.theme] || THEMES.solar;

  // Load state on mount
  useEffect(() => {
    const savedUnlocked = localStorage.getItem('averys_mind_unlocked');
    const savedDynamic = localStorage.getItem('averys_mind_dynamic');
    const savedWorkspace = localStorage.getItem('averys_mind_workspace');
    const savedSettings = localStorage.getItem('averys_mind_settings');

    if (savedUnlocked) {
      try { setUnlockedIds(new Set(JSON.parse(savedUnlocked))); } catch (e) {}
    }
    if (savedDynamic) {
      try { setDynamicElements(JSON.parse(savedDynamic)); } catch (e) {}
    }
    if (savedWorkspace) {
      try { setWorkspace(JSON.parse(savedWorkspace)); } catch (e) {}
    }
    if (savedSettings) {
      try { setSettings(JSON.parse(savedSettings)); } catch (e) {}
    }
  }, []);

  // Save state on changes
  useEffect(() => {
    setIsSaving(true);
    const saveTimeout = setTimeout(() => {
      localStorage.setItem('averys_mind_unlocked', JSON.stringify(Array.from(unlockedIds)));
      localStorage.setItem('averys_mind_dynamic', JSON.stringify(dynamicElements));
      localStorage.setItem('averys_mind_workspace', JSON.stringify(workspace));
      localStorage.setItem('averys_mind_settings', JSON.stringify(settings));
      setIsSaving(false);
    }, 500);
    return () => clearTimeout(saveTimeout);
  }, [unlockedIds, dynamicElements, workspace, settings]);

  const allKnownElements = { ...ALL_ELEMENTS, ...dynamicElements };
  const unlockedElements = Object.values(allKnownElements)
    .filter(e => unlockedIds.has(e.id))
    .sort((a, b) => a.name.localeCompare(b.name));

  const categorizedElements = useMemo(() => {
    const groups: Record<string, Element[]> = {};
    unlockedElements.forEach(el => {
      const cat = el.category || 'Misc';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(el);
    });
    return groups;
  }, [unlockedElements]);

  const filteredCategories = useMemo(() => {
    const filtered: Record<string, Element[]> = {};
    Object.entries(categorizedElements).forEach(([cat, els]) => {
      const matches = els.filter(e => e.name.toLowerCase().includes(searchTerm.toLowerCase()));
      if (matches.length > 0) filtered[cat] = matches;
    });
    return filtered;
  }, [categorizedElements, searchTerm]);

  const createParticles = (x: number, y: number, colorClass: string) => {
    const count = 20;
    const newParticles = Array.from({ length: count }).map(() => ({
      id: Math.random().toString(36).substr(2, 9),
      x, y,
      tx: (Math.random() - 0.5) * 300,
      ty: (Math.random() - 0.5) * 300,
      color: colorClass
    }));
    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 600);
  };

  const addToWorkspace = (elementId: string) => {
    const rect = workspaceRef.current?.getBoundingClientRect();
    if (!rect) return;
    const newItem: WorkspaceItem = {
      instanceId: Math.random().toString(36).substr(2, 9),
      elementId,
      x: rect.width / 2 + (Math.random() * 40 - 20) - 48,
      y: rect.height / 2 + (Math.random() * 40 - 20) - 48
    };
    setWorkspace(prev => [...prev, newItem]);
  };

  const removeFromWorkspace = (instanceId: string) => {
    setWorkspace(prev => prev.filter(item => item.instanceId !== instanceId));
  };

  const handleDragStart = (item: WorkspaceItem) => setDraggedItem(item);

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!draggedItem || !workspaceRef.current) return;
    const rect = workspaceRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left - 48;
    const y = clientY - rect.top - 48;
    setWorkspace(prev => prev.map(item => 
      item.instanceId === draggedItem.instanceId ? { ...item, x, y } : item
    ));
  };

  const handleDragEnd = async () => {
    if (!draggedItem) return;
    const currentItem = workspace.find(i => i.instanceId === draggedItem.instanceId);
    if (!currentItem) return;

    let targetItem: WorkspaceItem | null = null;
    for (const other of workspace) {
      if (other.instanceId === currentItem.instanceId) continue;
      const dx = Math.abs(currentItem.x - other.x);
      const dy = Math.abs(currentItem.y - other.y);
      if (dx < 64 && dy < 64) {
        targetItem = other;
        break;
      }
    }

    if (targetItem) {
      const nameA = allKnownElements[currentItem.elementId].name;
      const nameB = allKnownElements[targetItem.elementId].name;
      const ingredients = [currentItem.elementId, targetItem.elementId].sort();
      const staticCombo = COMBINATIONS.find(c => c.ingredients[0] === ingredients[0] && c.ingredients[1] === ingredients[1]);

      let resultElement: Element | null = null;
      if (staticCombo) {
        resultElement = allKnownElements[staticCombo.result];
      } else {
        if (unlockedIds.size >= settings.discoveryCap) {
          alert(`Capacity reached (${settings.discoveryCap})! Expand in settings.`);
          setDraggedItem(null);
          return;
        }
        setIsFusing(true);
        const synergy = await getDynamicCombination(nameA, nameB);
        const slug = synergy.name.toLowerCase().replace(/\s+/g, '_');
        resultElement = { 
          id: slug, 
          name: synergy.name, 
          emoji: synergy.emoji, 
          color: synergy.color,
          category: 'Synthesized'
        };
        setDynamicElements(prev => ({ ...prev, [slug]: resultElement! }));
      }

      if (resultElement) {
        const midX = (currentItem.x + targetItem.x) / 2 + 48;
        const midY = (currentItem.y + targetItem.y) / 2 + 48;
        createParticles(midX, midY, resultElement.color);
        setWorkspace(prev => prev.filter(item => 
          item.instanceId !== currentItem.instanceId && item.instanceId !== targetItem?.instanceId
        ).concat({
          instanceId: Math.random().toString(36).substr(2, 9),
          elementId: resultElement!.id,
          x: (currentItem.x + targetItem.x) / 2,
          y: (currentItem.y + targetItem.y) / 2
        }));
        if (!unlockedIds.has(resultElement.id)) {
          setUnlockedIds(prev => new Set([...Array.from(prev), resultElement!.id]));
          setNewDiscovery(resultElement);
          setCurrentLore(null);
          getAlchemicalLore(resultElement.name).then(setCurrentLore);
        }
      }
      setIsFusing(false);
    }
    setDraggedItem(null);
  };

  const flexClasses = {
    left: 'flex-row',
    right: 'flex-row-reverse',
    top: 'flex-col',
    bottom: 'flex-col-reverse'
  }[settings.sidebarPosition];

  const sidebarClasses = {
    left: 'w-80 h-full border-r',
    right: 'w-80 h-full border-l',
    top: 'w-full h-56 border-b',
    bottom: 'w-full h-56 border-t'
  }[settings.sidebarPosition];

  const capProgress = Math.min((unlockedIds.size / settings.discoveryCap) * 100, 100);

  return (
    <div className={`flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 selection:bg-white/20 font-['Space_Grotesk'] ${flexClasses}`}>
      {/* Sidebar Interface */}
      <aside className={`flex-shrink-0 glass border-white/5 flex flex-col z-20 ${sidebarClasses}`}>
        {/* Header - Only visible/formatted well on L/R positions */}
        {(settings.sidebarPosition === 'left' || settings.sidebarPosition === 'right') && (
          <div className="p-8 pb-4">
            <div className="flex flex-col gap-1 mb-6">
              <h1 className={`text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br ${activeTheme.gradient} drop-shadow-2xl`}>
                AVERY'S MIND
              </h1>
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] uppercase font-black tracking-[0.2em] text-slate-500">
                  <span>Manifestations</span>
                  <span>{unlockedIds.size} / {settings.discoveryCap > 2000 ? '∞' : settings.discoveryCap}</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${activeTheme.gradient} transition-all duration-500`} style={{ width: `${capProgress}%` }}></div>
                </div>
              </div>
            </div>
            <div className="relative group">
              <i className={`fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-xs transition-colors group-focus-within:${activeTheme.accent}`}></i>
              <input 
                type="text" placeholder="Recall..." value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 ${activeTheme.ring} transition-all placeholder:text-slate-600`}
              />
            </div>
          </div>
        )}

        {/* Top/Bottom Horizontal Header */}
        {(settings.sidebarPosition === 'top' || settings.sidebarPosition === 'bottom') && (
          <div className="flex items-center justify-between px-8 py-4 border-b border-white/5 bg-black/20">
             <h1 className={`text-xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br ${activeTheme.gradient}`}>AVERY'S MIND</h1>
             <div className="flex items-center gap-6">
               <div className="hidden lg:block w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                 <div className={`h-full bg-gradient-to-r ${activeTheme.gradient}`} style={{ width: `${capProgress}%` }}></div>
               </div>
               <input 
                 type="text" placeholder="Search..." value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 className={`bg-white/5 border border-white/10 rounded-xl px-4 py-1.5 text-xs focus:outline-none focus:ring-2 ${activeTheme.ring} w-40`}
               />
               <div className="flex gap-2">
                 <button onClick={() => setShowSettings(true)} className="p-2 text-slate-400 hover:text-white"><i className="fas fa-cog"></i></button>
                 <button onClick={() => setWorkspace([])} className="p-2 text-slate-400 hover:text-white"><i className="fas fa-broom"></i></button>
               </div>
             </div>
          </div>
        )}

        {/* Elements Grid categorized */}
        <div className={`flex-grow overflow-y-auto overflow-x-hidden custom-scrollbar px-6 py-4 ${settings.sidebarPosition === 'top' || settings.sidebarPosition === 'bottom' ? 'flex items-start gap-8' : ''}`}>
          {Object.entries(filteredCategories).map(([category, elements]) => (
            <div key={category} className={`${settings.sidebarPosition === 'top' || settings.sidebarPosition === 'bottom' ? 'flex-shrink-0' : 'mb-6'}`}>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 mb-3 ml-2">{category}</h3>
              <div className={`${settings.sidebarPosition === 'top' || settings.sidebarPosition === 'bottom' ? 'flex gap-3 h-28' : 'grid grid-cols-2 gap-3'}`}>
                {elements.map(el => (
                  <ElementBadge 
                    key={el.id} 
                    element={el} 
                    onClick={() => addToWorkspace(el.id)} 
                    className={`animate-pop ${settings.sidebarPosition === 'top' || settings.sidebarPosition === 'bottom' ? 'w-24 h-full flex-shrink-0' : ''}`} 
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer - Vertical only */}
        {(settings.sidebarPosition === 'left' || settings.sidebarPosition === 'right') && (
          <div className="p-6 bg-slate-900/40 backdrop-blur-2xl border-t border-white/5 flex flex-col gap-4">
            <div className="flex gap-2">
              <button onClick={() => setWorkspace([])} className="flex-grow py-4 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest rounded-2xl border border-white/5 transition-all active:scale-95">Clear</button>
              <button onClick={() => setShowSettings(true)} className={`w-14 h-14 flex items-center justify-center bg-white/5 hover:bg-white/10 text-slate-400 hover:${activeTheme.accent} rounded-2xl border border-white/5 transition-all`}><i className="fas fa-cog"></i></button>
              <button onClick={() => { if(confirm("Purge memory?")) { localStorage.clear(); window.location.reload(); }}} className="w-14 h-14 flex items-center justify-center bg-red-500/5 hover:bg-red-500/20 text-slate-600 hover:text-red-500 rounded-2xl transition-all"><i className="fas fa-trash-alt"></i></button>
            </div>
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-500">
                <div className={`w-1.5 h-1.5 rounded-full ${isSaving ? 'bg-white animate-pulse' : 'bg-green-500'}`}></div>
                {isSaving ? 'Syncing...' : 'Synced'}
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main Workspace Canvas */}
      <main ref={workspaceRef} className="flex-grow relative bg-[#020617] overflow-hidden" onMouseMove={handleDragMove} onMouseUp={handleDragEnd} onTouchMove={handleDragMove} onTouchEnd={handleDragEnd}>
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1.5px, transparent 1.5px)', backgroundSize: '80px 80px' }}></div>

        {isFusing && (
          <div className="absolute top-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-black/60 backdrop-blur-xl px-6 py-3 rounded-full border border-white/20 animate-pop">
            <div className={`w-4 h-4 ${activeTheme.accentBg} rounded-full animate-ping`}></div>
            <span className="text-xs font-black uppercase tracking-widest">Neural Synthesis...</span>
          </div>
        )}

        {workspace.length === 0 && !isFusing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center opacity-10 select-none pointer-events-none">
            <i className="fas fa-brain text-9xl mb-6"></i>
            <h2 className="text-2xl font-black tracking-widest uppercase">Begin Creation</h2>
          </div>
        )}

        {particles.map(p => (
          <div key={p.id} className={`particle w-2 h-2 ${p.color}`} style={{ left: p.x, top: p.y, '--tw-translate-x': `${p.tx}px`, '--tw-translate-y': `${p.ty}px` } as any} />
        ))}

        {workspace.map(item => {
          const el = allKnownElements[item.elementId];
          const isDragging = draggedItem?.instanceId === item.instanceId;
          return (
            <div
              key={item.instanceId} onMouseDown={() => handleDragStart(item)} onTouchStart={() => handleDragStart(item)} onDoubleClick={() => removeFromWorkspace(item.instanceId)}
              className={`absolute cursor-grab active:cursor-grabbing select-none transition-transform duration-100 ${isDragging ? 'z-50 scale-110' : 'z-10'}`}
              style={{ left: item.x, top: item.y, touchAction: 'none' }}
            >
              <div className={`flex flex-col items-center justify-center p-3 rounded-3xl shadow-2xl border-2 w-28 h-28 transition-all ${isDragging ? `border-white shadow-xl ${activeTheme.glow}` : 'border-white/5 bg-slate-900/60 backdrop-blur-lg'}`}>
                <div className="text-5xl mb-1 drop-shadow-xl">{el.emoji}</div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-tighter text-center line-clamp-1 w-full px-1">{el.name}</div>
              </div>
            </div>
          );
        })}
      </main>

      {newDiscovery && <DiscoveryModal element={newDiscovery} lore={currentLore} onClose={() => setNewDiscovery(null)} />}
      {showSettings && <SettingsModal settings={settings} onUpdate={setSettings} onClose={() => setShowSettings(false)} />}
    </div>
  );
};

export default App;
