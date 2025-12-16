export enum Tab {
  Home = 'Home',
  Encyclopedia = 'Encyclopedia',
  Ebinator = 'Ebinator'
}

export interface Creature {
  id: number;
  name: string;
  scientificName: string;
  image: string;
  tags: string[];
  color: string;
  rarity: number; // 1-5
  shrimpness: number; // 0-100%
  taste: string;
  description: string;
}

export type EbinatorAnswer = 'yes' | 'no' | 'unknown';

export interface ChatMessage {
  id: number;
  sender: 'user' | 'ebinator';
  text?: string;
  isThinking?: boolean;
  resultCreature?: Creature;
}
