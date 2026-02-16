
export interface Element {
  id: string;
  name: string;
  emoji: string;
  color: string;
  category?: string;
  isInitial?: boolean;
}

export interface Combination {
  ingredients: [string, string];
  result: string;
}

export interface WorkspaceItem {
  instanceId: string;
  elementId: string;
  x: number;
  y: number;
}

export interface AlchemicalLore {
  description: string;
  fact: string;
}

export type SidebarPosition = 'left' | 'right' | 'top' | 'bottom';

export interface GameSettings {
  discoveryCap: number;
  theme: 'solar' | 'glacier' | 'nebula' | 'forest' | 'void';
  sidebarPosition: SidebarPosition;
}
