
import { Element, Combination } from '../types';

export const ALL_ELEMENTS: Record<string, Element> = {
  // Core
  'air': { id: 'air', name: 'Air', emoji: '💨', color: 'bg-blue-100', category: 'Core', isInitial: true },
  'earth': { id: 'earth', name: 'Earth', emoji: '🌱', color: 'bg-amber-800', category: 'Core', isInitial: true },
  'fire': { id: 'fire', name: 'Fire', emoji: '🔥', color: 'bg-orange-600', category: 'Core', isInitial: true },
  'water': { id: 'water', name: 'Water', emoji: '💧', color: 'bg-blue-600', category: 'Core', isInitial: true },

  // Nature & Weather
  'lava': { id: 'lava', name: 'Lava', emoji: '🌋', color: 'bg-red-700', category: 'Nature' },
  'dust': { id: 'dust', name: 'Dust', emoji: '🌫️', color: 'bg-slate-400', category: 'Nature' },
  'mud': { id: 'mud', name: 'Mud', emoji: '💩', color: 'bg-yellow-900', category: 'Nature' },
  'energy': { id: 'energy', name: 'Energy', emoji: '⚡', color: 'bg-yellow-400', category: 'Nature' },
  'rain': { id: 'rain', name: 'Rain', emoji: '🌧️', color: 'bg-blue-400', category: 'Nature' },
  'steam': { id: 'steam', name: 'Steam', emoji: '♨️', color: 'bg-slate-200', category: 'Nature' },
  'stone': { id: 'stone', name: 'Stone', emoji: '🪨', color: 'bg-gray-500', category: 'Nature' },
  'sand': { id: 'sand', name: 'Sand', emoji: '🏖️', color: 'bg-yellow-200', category: 'Nature' },
  'glass': { id: 'glass', name: 'Glass', emoji: '🍷', color: 'bg-cyan-100', category: 'Nature' },
  'cloud': { id: 'cloud', name: 'Cloud', emoji: '☁️', color: 'bg-white', category: 'Nature' },
  'storm': { id: 'storm', name: 'Storm', emoji: '⛈️', color: 'bg-slate-700', category: 'Nature' },
  'hurricane': { id: 'hurricane', name: 'Hurricane', emoji: '🌀', color: 'bg-blue-900', category: 'Nature' },
  'obsidian': { id: 'obsidian', name: 'Obsidian', emoji: '💎', color: 'bg-purple-900', category: 'Nature' },
  'plant': { id: 'plant', name: 'Plant', emoji: '🌿', color: 'bg-emerald-500', category: 'Nature' },
  'tree': { id: 'tree', name: 'Tree', emoji: '🌳', color: 'bg-green-700', category: 'Nature' },
  'flower': { id: 'flower', name: 'Flower', emoji: '🌸', color: 'bg-pink-400', category: 'Nature' },
  'forest': { id: 'forest', name: 'Forest', emoji: '🌲', color: 'bg-green-900', category: 'Nature' },
  'grass': { id: 'grass', name: 'Grass', emoji: '🌱', color: 'bg-green-400', category: 'Nature' },
  'algae': { id: 'algae', name: 'Algae', emoji: '🌿', color: 'bg-green-300', category: 'Nature' },
  'ash': { id: 'ash', name: 'Ash', emoji: '🌑', color: 'bg-gray-600', category: 'Nature' },

  // Life & Beings
  'life': { id: 'life', name: 'Life', emoji: '🧬', color: 'bg-green-400', category: 'Life' },
  'human': { id: 'human', name: 'Human', emoji: '👤', color: 'bg-orange-200', category: 'Life' },
  'bird': { id: 'bird', name: 'Bird', emoji: '🐦', color: 'bg-sky-400', category: 'Life' },
  'fish': { id: 'fish', name: 'Fish', emoji: '🐟', color: 'bg-blue-500', category: 'Life' },
  'lizard': { id: 'lizard', name: 'Lizard', emoji: '🦎', color: 'bg-green-600', category: 'Life' },
  'bacteria': { id: 'bacteria', name: 'Bacteria', emoji: '🧫', color: 'bg-green-300', category: 'Life' },
  'plankton': { id: 'plankton', name: 'Plankton', emoji: '🦠', color: 'bg-blue-200', category: 'Life' },
  'whale': { id: 'whale', name: 'Whale', emoji: '🐋', color: 'bg-blue-800', category: 'Life' },
  'shark': { id: 'shark', name: 'Shark', emoji: '🦈', color: 'bg-slate-500', category: 'Life' },
  'cat': { id: 'cat', name: 'Cat', emoji: '🐱', color: 'bg-orange-400', category: 'Life' },
  'dog': { id: 'dog', name: 'Dog', emoji: '🐶', color: 'bg-amber-600', category: 'Life' },
  'horse': { id: 'horse', name: 'Horse', emoji: '🐎', color: 'bg-amber-900', category: 'Life' },
  'dinosaur': { id: 'dinosaur', name: 'Dinosaur', emoji: '🦖', color: 'bg-emerald-800', category: 'Life' },

  // Civilization & Professions
  'tool': { id: 'tool', name: 'Tool', emoji: '🛠️', color: 'bg-gray-400', category: 'Civ' },
  'sword': { id: 'sword', name: 'Sword', emoji: '⚔️', color: 'bg-slate-300', category: 'Civ' },
  'hammer': { id: 'hammer', name: 'Hammer', emoji: '🔨', color: 'bg-slate-500', category: 'Civ' },
  'house': { id: 'house', name: 'House', emoji: '🏠', color: 'bg-amber-100', category: 'Civ' },
  'city': { id: 'city', name: 'City', emoji: '🏙️', color: 'bg-indigo-200', category: 'Civ' },
  'village': { id: 'village', name: 'Village', emoji: '🏡', color: 'bg-green-100', category: 'Civ' },
  'road': { id: 'road', name: 'Road', emoji: '🛣️', color: 'bg-slate-700', category: 'Civ' },
  'doctor': { id: 'doctor', name: 'Doctor', emoji: '👨‍⚕️', color: 'bg-blue-100', category: 'Civ' },
  'warrior': { id: 'warrior', name: 'Warrior', emoji: '⚔️', color: 'bg-red-800', category: 'Civ' },
  'knight': { id: 'knight', name: 'Knight', emoji: '🛡️', color: 'bg-slate-400', category: 'Civ' },
  'wizard': { id: 'wizard', name: 'Wizard', emoji: '🧙', color: 'bg-indigo-600', category: 'Civ' },
  'farmer': { id: 'farmer', name: 'Farmer', emoji: '👨‍🌾', color: 'bg-amber-200', category: 'Civ' },
  'cook': { id: 'cook', name: 'Cook', emoji: '👨‍🍳', color: 'bg-white', category: 'Civ' },
  'scientist': { id: 'scientist', name: 'Scientist', emoji: '👨‍🔬', color: 'bg-cyan-100', category: 'Civ' },
  'astronomer': { id: 'astronomer', name: 'Astronomer', emoji: '🔭', color: 'bg-indigo-900', category: 'Civ' },

  // Food
  'wheat': { id: 'wheat', name: 'Wheat', emoji: '🌾', color: 'bg-yellow-200', category: 'Food' },
  'flour': { id: 'flour', name: 'Flour', emoji: '🥯', color: 'bg-slate-50', category: 'Food' },
  'dough': { id: 'dough', name: 'Dough', emoji: '🥐', color: 'bg-orange-100', category: 'Food' },
  'bread': { id: 'bread', name: 'Bread', emoji: '🍞', color: 'bg-amber-400', category: 'Food' },
  'pizza': { id: 'pizza', name: 'Pizza', emoji: '🍕', color: 'bg-red-400', category: 'Food' },
  'sandwich': { id: 'sandwich', name: 'Sandwich', emoji: '🥪', color: 'bg-amber-200', category: 'Food' },
  'meat': { id: 'meat', name: 'Meat', emoji: '🥩', color: 'bg-red-500', category: 'Food' },
  'milk': { id: 'milk', name: 'Milk', emoji: '🥛', color: 'bg-white', category: 'Food' },
  'cheese': { id: 'cheese', name: 'Cheese', emoji: '🧀', color: 'bg-yellow-400', category: 'Food' },

  // Science & Tech
  'metal': { id: 'metal', name: 'Metal', emoji: '🔩', color: 'bg-zinc-400', category: 'Tech' },
  'steel': { id: 'steel', name: 'Steel', emoji: '🏢', color: 'bg-slate-400', category: 'Tech' },
  'electricity': { id: 'electricity', name: 'Electricity', emoji: '🔌', color: 'bg-yellow-200', category: 'Tech' },
  'computer': { id: 'computer', name: 'Computer', emoji: '💻', color: 'bg-slate-700', category: 'Tech' },
  'robot': { id: 'robot', name: 'Robot', emoji: '🤖', color: 'bg-slate-400', category: 'Tech' },
  'ai': { id: 'ai', name: 'A.I.', emoji: '🧠', color: 'bg-purple-500', category: 'Tech' },
  'internet': { id: 'internet', name: 'Internet', emoji: '🌐', color: 'bg-blue-400', category: 'Tech' },
  'car': { id: 'car', name: 'Car', emoji: '🚗', color: 'bg-red-500', category: 'Tech' },
  'rocket': { id: 'rocket', name: 'Rocket', emoji: '🚀', color: 'bg-slate-100', category: 'Tech' },
  'lens': { id: 'lens', name: 'Lens', emoji: '🔍', color: 'bg-cyan-100', category: 'Tech' },
  'telescope': { id: 'telescope', name: 'Telescope', emoji: '🔭', color: 'bg-indigo-900', category: 'Tech' },
  'microscope': { id: 'microscope', name: 'Microscope', emoji: '🔬', color: 'bg-emerald-100', category: 'Tech' },
  'wire': { id: 'wire', name: 'Wire', emoji: '〰️', color: 'bg-slate-400', category: 'Tech' },

  // Fantasy & Mythology
  'magic': { id: 'magic', name: 'Magic', emoji: '🪄', color: 'bg-purple-600', category: 'Fantasy' },
  'dragon': { id: 'dragon', name: 'Dragon', emoji: '🐉', color: 'bg-green-800', category: 'Fantasy' },
  'phoenix': { id: 'phoenix', name: 'Phoenix', emoji: '🐦‍🔥', color: 'bg-orange-500', category: 'Fantasy' },
  'unicorn': { id: 'unicorn', name: 'Unicorn', emoji: '🦄', color: 'bg-pink-200', category: 'Fantasy' },
  'ghost': { id: 'ghost', name: 'Ghost', emoji: '👻', color: 'bg-white', category: 'Fantasy' },
  'vampire': { id: 'vampire', name: 'Vampire', emoji: '🧛', color: 'bg-black', category: 'Fantasy' },
  'werewolf': { id: 'werewolf', name: 'Werewolf', emoji: '🐺', color: 'bg-amber-900', category: 'Fantasy' },
  'alien': { id: 'alien', name: 'Alien', emoji: '👽', color: 'bg-green-500', category: 'Fantasy' },
  'elf': { id: 'elf', name: 'Elf', emoji: '🧝', color: 'bg-green-200', category: 'Fantasy' },
  'orc': { id: 'orc', name: 'Orc', emoji: '👹', color: 'bg-red-900', category: 'Fantasy' },
  'troll': { id: 'troll', name: 'Troll', emoji: '👺', color: 'bg-orange-900', category: 'Fantasy' },

  // Space
  'sun': { id: 'sun', name: 'Sun', emoji: '☀️', color: 'bg-yellow-500', category: 'Space' },
  'moon': { id: 'moon', name: 'Moon', emoji: '🌙', color: 'bg-slate-300', category: 'Space' },
  'star': { id: 'star', name: 'Star', emoji: '✨', color: 'bg-yellow-100', category: 'Space' },
  'planet': { id: 'planet', name: 'Planet', emoji: '🪐', color: 'bg-indigo-600', category: 'Space' },
  'black_hole': { id: 'black_hole', name: 'Black Hole', emoji: '🕳️', color: 'bg-black', category: 'Space' },
  'galaxy': { id: 'galaxy', name: 'Galaxy', emoji: '🌌', color: 'bg-indigo-950', category: 'Space' },
  'supernova': { id: 'supernova', name: 'Supernova', emoji: '💥', color: 'bg-white', category: 'Space' },

  // Concepts & Emotions
  'love': { id: 'love', name: 'Love', emoji: '❤️', color: 'bg-red-500', category: 'Abstract' },
  'time': { id: 'time', name: 'Time', emoji: '⏳', color: 'bg-amber-600', category: 'Abstract' },
  'death': { id: 'death', name: 'Death', emoji: '💀', color: 'bg-black', category: 'Abstract' },
  'logic': { id: 'logic', name: 'Logic', emoji: '📐', color: 'bg-blue-400', category: 'Abstract' },
  'chaos': { id: 'chaos', name: 'Chaos', emoji: '🌀', color: 'bg-purple-900', category: 'Abstract' },
  'money': { id: 'money', name: 'Money', emoji: '💵', color: 'bg-green-600', category: 'Abstract' },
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

  // Nature
  { ingredients: ['plant', 'fire'], result: 'ash' },
  { ingredients: ['plant', 'water'], result: 'algae' },
  { ingredients: ['algae', 'life'], result: 'plankton' },
  { ingredients: ['plankton', 'fish'], result: 'whale' },
  { ingredients: ['stone', 'water'], result: 'algae' },
  { ingredients: ['plant', 'earth'], result: 'tree' },
  { ingredients: ['tree', 'tree'], result: 'forest' },
  { ingredients: ['plant', 'plant'], result: 'grass' },
  { ingredients: ['rain', 'sun'], result: 'flower' },
  { ingredients: ['cloud', 'energy'], result: 'storm' },
  { ingredients: ['storm', 'water'], result: 'hurricane' },
  { ingredients: ['life', 'water'], result: 'fish' },
  { ingredients: ['life', 'air'], result: 'bird' },
  { ingredients: ['life', 'earth'], result: 'human' },
  { ingredients: ['lizard', 'time'], result: 'dinosaur' },

  // Tech & Civ
  { ingredients: ['human', 'stone'], result: 'tool' },
  { ingredients: ['human', 'metal'], result: 'steel' },
  { ingredients: ['metal', 'energy'], result: 'electricity' },
  { ingredients: ['steel', 'electricity'], result: 'computer' },
  { ingredients: ['computer', 'computer'], result: 'internet' },
  { ingredients: ['computer', 'life'], result: 'ai' },
  { ingredients: ['ai', 'metal'], result: 'robot' },
  { ingredients: ['tool', 'metal'], result: 'sword' },
  { ingredients: ['tool', 'stone'], result: 'hammer' },
  { ingredients: ['human', 'fire'], result: 'cook' },
  { ingredients: ['human', 'plant'], result: 'farmer' },
  { ingredients: ['human', 'energy'], result: 'wizard' },
  { ingredients: ['wizard', 'energy'], result: 'magic' },
  { ingredients: ['stone', 'stone'], result: 'tool' },
  { ingredients: ['glass', 'metal'], result: 'lens' },
  { ingredients: ['lens', 'lens'], result: 'telescope' },
  { ingredients: ['telescope', 'human'], result: 'astronomer' },
  { ingredients: ['internet', 'human'], result: 'scientist' },

  // Food
  { ingredients: ['farmer', 'earth'], result: 'wheat' },
  { ingredients: ['wheat', 'stone'], result: 'flour' },
  { ingredients: ['flour', 'water'], result: 'dough' },
  { ingredients: ['dough', 'fire'], result: 'bread' },
  { ingredients: ['bread', 'meat'], result: 'sandwich' },
  { ingredients: ['bread', 'cheese'], result: 'pizza' },

  // Space
  { ingredients: ['sun', 'moon'], result: 'star' },
  { ingredients: ['star', 'star'], result: 'galaxy' },
  { ingredients: ['galaxy', 'galaxy'], result: 'black_hole' },

  // Abstract
  { ingredients: ['human', 'human'], result: 'love' },
  { ingredients: ['life', 'time'], result: 'death' },
];

export const ELEMENT_LIST = Object.values(ALL_ELEMENTS);
