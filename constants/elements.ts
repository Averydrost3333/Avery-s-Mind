
import { Element, Combination } from '../types';

export const ALL_ELEMENTS: Record<string, Element> = {
  // Core
  'air': { id: 'air', name: 'Air', emoji: '💨', color: 'bg-blue-100', isInitial: true },
  'earth': { id: 'earth', name: 'Earth', emoji: '🌱', color: 'bg-amber-800', isInitial: true },
  'fire': { id: 'fire', name: 'Fire', emoji: '🔥', color: 'bg-orange-600', isInitial: true },
  'water': { id: 'water', name: 'Water', emoji: '💧', color: 'bg-blue-600', isInitial: true },

  // Nature & Weather
  'lava': { id: 'lava', name: 'Lava', emoji: '🌋', color: 'bg-red-700' },
  'dust': { id: 'dust', name: 'Dust', emoji: '🌫️', color: 'bg-slate-400' },
  'mud': { id: 'mud', name: 'Mud', emoji: '💩', color: 'bg-yellow-900' },
  'energy': { id: 'energy', name: 'Energy', emoji: '⚡', color: 'bg-yellow-400' },
  'rain': { id: 'rain', name: 'Rain', emoji: '🌧️', color: 'bg-blue-400' },
  'steam': { id: 'steam', name: 'Steam', emoji: '♨️', color: 'bg-slate-200' },
  'stone': { id: 'stone', name: 'Stone', emoji: '🪨', color: 'bg-gray-500' },
  'sand': { id: 'sand', name: 'Sand', emoji: '🏖️', color: 'bg-yellow-200' },
  'glass': { id: 'glass', name: 'Glass', emoji: '🍷', color: 'bg-cyan-100' },
  'cloud': { id: 'cloud', name: 'Cloud', emoji: '☁️', color: 'bg-white' },
  'storm': { id: 'storm', name: 'Storm', emoji: '⛈️', color: 'bg-slate-700' },
  'hurricane': { id: 'hurricane', name: 'Hurricane', emoji: '🌀', color: 'bg-blue-900' },
  'obsidian': { id: 'obsidian', name: 'Obsidian', emoji: '💎', color: 'bg-purple-900' },
  'plant': { id: 'plant', name: 'Plant', emoji: '🌿', color: 'bg-emerald-500' },
  'tree': { id: 'tree', name: 'Tree', emoji: '🌳', color: 'bg-green-700' },
  'flower': { id: 'flower', name: 'Flower', emoji: '🌸', color: 'bg-pink-400' },
  'forest': { id: 'forest', name: 'Forest', emoji: '🌲', color: 'bg-green-900' },

  // Life & Beings
  'life': { id: 'life', name: 'Life', emoji: '🧬', color: 'bg-green-400' },
  'human': { id: 'human', name: 'Human', emoji: '👤', color: 'bg-orange-200' },
  'bird': { id: 'bird', name: 'Bird', emoji: '🐦', color: 'bg-sky-400' },
  'fish': { id: 'fish', name: 'Fish', emoji: '🐟', color: 'bg-blue-500' },
  'lizard': { id: 'lizard', name: 'Lizard', emoji: '🦎', color: 'bg-green-600' },
  'bacteria': { id: 'bacteria', name: 'Bacteria', emoji: '🧫', color: 'bg-green-300' },
  'doctor': { id: 'doctor', name: 'Doctor', emoji: '👨‍⚕️', color: 'bg-blue-100' },
  'warrior': { id: 'warrior', name: 'Warrior', emoji: '⚔️', color: 'bg-red-800' },
  'knight': { id: 'knight', name: 'Knight', emoji: '🛡️', color: 'bg-slate-400' },
  'wizard': { id: 'wizard', name: 'Wizard', emoji: '🧙', color: 'bg-indigo-600' },
  'alien': { id: 'alien', name: 'Alien', emoji: '👽', color: 'bg-green-500' },
  'ghost': { id: 'ghost', name: 'Ghost', emoji: '👻', color: 'bg-white' },

  // Tech & Materials
  'metal': { id: 'metal', name: 'Metal', emoji: '🔩', color: 'bg-zinc-400' },
  'steel': { id: 'steel', name: 'Steel', emoji: '🏢', color: 'bg-slate-400' },
  'electricity': { id: 'electricity', name: 'Electricity', emoji: '🔌', color: 'bg-yellow-200' },
  'computer': { id: 'computer', name: 'Computer', emoji: '💻', color: 'bg-slate-700' },
  'robot': { id: 'robot', name: 'Robot', emoji: '🤖', color: 'bg-slate-400' },
  'ai': { id: 'ai', name: 'A.I.', emoji: '🧠', color: 'bg-purple-500' },
  'internet': { id: 'internet', name: 'Internet', emoji: '🌐', color: 'bg-blue-400' },
  'car': { id: 'car', name: 'Car', emoji: '🚗', color: 'bg-red-500' },
  'rocket': { id: 'rocket', name: 'Rocket', emoji: '🚀', color: 'bg-slate-100' },
  'laser': { id: 'laser', name: 'Laser', emoji: '🔫', color: 'bg-red-400' },
  'phone': { id: 'phone', name: 'Smartphone', emoji: '📱', color: 'bg-slate-800' },

  // Fantasy & Mythology
  'magic': { id: 'magic', name: 'Magic', emoji: '🪄', color: 'bg-purple-600' },
  'dragon': { id: 'dragon', name: 'Dragon', emoji: '🐉', color: 'bg-green-800' },
  'phoenix': { id: 'phoenix', name: 'Phoenix', emoji: '🐦‍🔥', color: 'bg-orange-500' },
  'unicorn': { id: 'unicorn', name: 'Unicorn', emoji: '🦄', color: 'bg-pink-200' },
  'griffin': { id: 'griffin', name: 'Griffin', emoji: '🦅', color: 'bg-amber-600' },
  'vampire': { id: 'vampire', name: 'Vampire', emoji: '🧛', color: 'bg-black' },
  'werewolf': { id: 'werewolf', name: 'Werewolf', emoji: '🐺', color: 'bg-amber-900' },
  'sword': { id: 'sword', name: 'Sword', emoji: '⚔️', color: 'bg-slate-300' },

  // Space
  'sun': { id: 'sun', name: 'Sun', emoji: '☀️', color: 'bg-yellow-500' },
  'moon': { id: 'moon', name: 'Moon', emoji: '🌙', color: 'bg-slate-300' },
  'star': { id: 'star', name: 'Star', emoji: '✨', color: 'bg-yellow-100' },
  'planet': { id: 'planet', name: 'Planet', emoji: '🪐', color: 'bg-indigo-600' },
  'black_hole': { id: 'black_hole', name: 'Black Hole', emoji: '🕳️', color: 'bg-black' },
  'galaxy': { id: 'galaxy', name: 'Galaxy', emoji: '🌌', color: 'bg-indigo-950' },
  'supernova': { id: 'supernova', name: 'Supernova', emoji: '💥', color: 'bg-white' },

  // Concepts & Emotions
  'love': { id: 'love', name: 'Love', emoji: '❤️', color: 'bg-red-500' },
  'time': { id: 'time', name: 'Time', emoji: '⏳', color: 'bg-amber-600' },
  'death': { id: 'death', name: 'Death', emoji: '💀', color: 'bg-black' },
  'logic': { id: 'logic', name: 'Logic', emoji: '📐', color: 'bg-blue-400' },
  'chaos': { id: 'chaos', name: 'Chaos', emoji: '🌀', color: 'bg-purple-900' },
  'peace': { id: 'peace', name: 'Peace', emoji: '🕊️', color: 'bg-white' },
  'war': { id: 'war', name: 'War', emoji: '⚔️', color: 'bg-red-900' },
  'money': { id: 'money', name: 'Money', emoji: '💵', color: 'bg-green-600' },
};

export const COMBINATIONS: Combination[] = [
  // Elementary
  { ingredients: ['fire', 'earth'], result: 'lava' },
  { ingredients: ['air', 'earth'], result: 'dust' },
  { ingredients: ['water', 'earth'], result: 'mud' },
  { ingredients: ['air', 'fire'], result: 'energy' },
  { ingredients: ['air', 'water'], result: 'rain' },
  { ingredients: ['fire', 'water'], result: 'steam' },
  { ingredients: ['lava', 'air'], result: 'stone' },
  { ingredients: ['lava', 'water'], result: 'obsidian' },
  { ingredients: ['stone', 'fire'], result: 'metal' },
  { ingredients: ['stone', 'air'], result: 'sand' },
  { ingredients: ['sand', 'fire'], result: 'glass' },
  { ingredients: ['rain', 'earth'], result: 'plant' },
  { ingredients: ['energy', 'mud'], result: 'life' },

  // Nature Path
  { ingredients: ['plant', 'earth'], result: 'tree' },
  { ingredients: ['tree', 'tree'], result: 'forest' },
  { ingredients: ['rain', 'sun'], result: 'flower' },
  { ingredients: ['cloud', 'energy'], result: 'storm' },
  { ingredients: ['storm', 'water'], result: 'hurricane' },
  { ingredients: ['life', 'water'], result: 'fish' },
  { ingredients: ['life', 'air'], result: 'bird' },
  { ingredients: ['life', 'earth'], result: 'human' },

  // Tech Path
  { ingredients: ['human', 'metal'], result: 'steel' },
  { ingredients: ['metal', 'energy'], result: 'electricity' },
  { ingredients: ['steel', 'electricity'], result: 'computer' },
  { ingredients: ['computer', 'computer'], result: 'internet' },
  { ingredients: ['computer', 'life'], result: 'ai' },
  { ingredients: ['ai', 'metal'], result: 'robot' },

  // Fantasy Path
  { ingredients: ['human', 'energy'], result: 'wizard' },
  { ingredients: ['wizard', 'energy'], result: 'magic' },
  { ingredients: ['magic', 'lizard'], result: 'dragon' },
  { ingredients: ['bird', 'fire'], result: 'phoenix' },
  { ingredients: ['magic', 'horse'], result: 'unicorn' }, // Horse dynamic
  { ingredients: ['human', 'war'], result: 'warrior' },
  { ingredients: ['warrior', 'steel'], result: 'knight' },

  // Abstract Path
  { ingredients: ['human', 'human'], result: 'love' },
  { ingredients: ['life', 'time'], result: 'death' },
  { ingredients: ['war', 'peace'], result: 'logic' },
  { ingredients: ['logic', 'chaos'], result: 'internet' },
];

export const ELEMENT_LIST = Object.values(ALL_ELEMENTS);
