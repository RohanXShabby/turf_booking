export type GroupMatchStatus = 'pending' | 'filling' | 'confirmed' | 'cancelled' | 'completed';

export interface GroupMatch {
  _id: string;
  creator: string;
  venue: string;
  date: string;
  startTime: string;
  endTime: string;
  sport: string;
  requiredPlayers: number;
  currentPlayers: number;
  players: string[];
  status: GroupMatchStatus;
  totalAmount: number;
  amountPerPlayer: number;
  booking?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGroupMatchData {
  venue: string;
  date: string;
  startTime: string;
  endTime: string;
  sport: string;
  requiredPlayers: number;
}
