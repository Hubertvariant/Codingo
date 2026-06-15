/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ExerciseType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  FILL_THE_BLANKS = 'FILL_THE_BLANKS',
  CODE_ORDER = 'CODE_ORDER',
  PAIR_MATCHING = 'PAIR_MATCHING',
  TRUE_FALSE = 'TRUE_FALSE'
}

export interface PairMatch {
  id: string;
  left: string;
  right: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  code?: string; // Optional code snippet
  options?: string[]; // Multiple choice options or draggable code blocks
  correctAnswer: string | string[]; // Single string or array of strings (e.g. for code order or fill-the-blanks)
  pairs?: PairMatch[]; // For PAIR_MATCHING exercise type
  explanation?: string; // Duo explains the concept
}

export interface Lesson {
  id: string;
  levelId: string;
  title: string;
  description: string;
  xpReward: number;
  gemReward: number;
  exercises: Exercise[];
}

export interface TrackLevel {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface LearningTrack {
  id: 'python' | 'javascript';
  title: string;
  icon: string;
  description: string;
  levels: TrackLevel[];
}

export interface UserProgress {
  currentTrackId: 'python' | 'javascript';
  xp: number;
  gems: number;
  hearts: number; // Max 5, loses 1 per mistake
  lastHeartRestore: number; // Timestamp of last heart restoration
  streak: number; // Streak in days
  lastCompletedDate: string | null; // Keep track of dates (YYYY-MM-DD)
  completedLessons: string[]; // Set of completed lesson IDs
  league: 'Bronze' | 'Prata' | 'Ouro' | 'Safira' | 'Rubi' | 'Diamante';
  leaguePosition: number;
  notificationsEnabled: boolean;
  isOffline: boolean;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  isUser: boolean;
  recentActivity?: string;
}

export interface DuoNotification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  type: 'streak' | 'ranking' | 'daily' | 'system';
}

export interface ShopItem {
  id: string;
  title: string;
  description: string;
  cost: number;
  icon: string;
  actionType: 'restore_hearts' | 'streak_freeze' | 'xp_boost' | 'unlock_avatar';
}
