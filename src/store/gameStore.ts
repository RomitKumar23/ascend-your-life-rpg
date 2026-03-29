import { create } from 'zustand';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'boss';
export type TaskStatus = 'todo' | 'in-progress' | 'completed' | 'failed';
export type MissionType = 'daily' | 'habit' | 'goal';
export type GoalStatus = 'pending' | 'in-progress' | 'completed' | 'failed';

export interface Task {
  id: string;
  title: string;
  difficulty: Difficulty;
  xpReward: number;
  deadline?: string;
  category: string;
  status: TaskStatus;
  missionType?: MissionType;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  xpReward: number;
  status: GoalStatus;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  streak: number;
  completedToday: boolean;
  history: boolean[]; // last 30 days
}

export interface Reward {
  id: string;
  name: string;
  xpCost: number;
  unlocked: boolean;
  icon: string;
}

export interface PlayerStats {
  strength: number;
  discipline: number;
  focus: number;
  health: number;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  level: number;
  xp: number;
  weeklyScore: number;
  avatar: string;
}

interface PenaltyState {
  active: boolean;
  challenge: string;
  quote: string;
  failedTask: string;
}

interface GameState {
  playerName: string;
  level: number;
  currentXP: number;
  xpToNext: number;
  totalXP: number;
  dailyStreak: number;
  stats: PlayerStats;
  tasks: Task[];
  habits: Habit[];
  rewards: Reward[];
  goals: Goal[];
  leaderboard: LeaderboardEntry[];
  penalty: PenaltyState;
  weeklyXP: number[];

  completeTask: (taskId: string) => void;
  failTask: (taskId: string) => void;
  moveTask: (taskId: string, status: TaskStatus) => void;
  toggleHabit: (habitId: string) => void;
  unlockReward: (rewardId: string) => void;
  dismissPenalty: () => void;
  addTask: (task: Omit<Task, 'id' | 'status'>) => void;
  addGoal: (goal: Omit<Goal, 'id' | 'status'>) => void;
  updateGoalStatus: (goalId: string, status: GoalStatus) => void;
}

const PUNISHMENTS = [
  "Do 30 push-ups",
  "Hold a plank for 60 seconds",
  "Run 1 mile",
  "Do 50 jumping jacks",
  "Cold shower for 2 minutes",
  "No phone for 1 hour",
  "Write 500 words",
  "Meditate for 15 minutes",
];

const QUOTES = [
  "Pain is temporary. Quitting lasts forever.",
  "The only impossible journey is the one you never begin.",
  "Discipline is choosing between what you want now and what you want most.",
  "Fall seven times, stand up eight.",
  "Your future self is watching you right now through memories.",
];

export const useGameStore = create<GameState>((set, get) => ({
  playerName: "HUNTER",
  level: 7,
  currentXP: 420,
  xpToNext: 1000,
  totalXP: 7420,
  dailyStreak: 14,
  stats: { strength: 24, discipline: 31, focus: 28, health: 22 },
  weeklyXP: [120, 250, 180, 320, 200, 280, 150],

  tasks: [
    { id: '1', title: 'Complete project proposal', difficulty: 'hard', xpReward: 80, category: 'Work', status: 'todo', deadline: 'Today', missionType: 'daily' },
    { id: '2', title: 'Review pull requests', difficulty: 'medium', xpReward: 40, category: 'Work', status: 'in-progress', deadline: 'Today', missionType: 'daily' },
    { id: '3', title: 'Read 30 pages', difficulty: 'easy', xpReward: 20, category: 'Growth', status: 'todo', missionType: 'habit' },
    { id: '4', title: 'Deploy staging build', difficulty: 'boss', xpReward: 150, category: 'Work', status: 'todo', deadline: 'Tomorrow', missionType: 'goal' },
    { id: '5', title: 'Write unit tests', difficulty: 'medium', xpReward: 50, category: 'Work', status: 'completed', missionType: 'daily' },
    { id: '6', title: 'Morning run 5K', difficulty: 'hard', xpReward: 60, category: 'Fitness', status: 'completed', missionType: 'habit' },
  ],

  habits: [
    { id: 'h1', name: 'Gym', icon: '💪', streak: 14, completedToday: false, history: Array(30).fill(false).map((_, i) => i < 20 && Math.random() > 0.3) },
    { id: 'h2', name: 'Meditation', icon: '🧘', streak: 7, completedToday: true, history: Array(30).fill(false).map((_, i) => i < 20 && Math.random() > 0.4) },
    { id: 'h3', name: 'Reading', icon: '📖', streak: 21, completedToday: false, history: Array(30).fill(false).map((_, i) => i < 20 && Math.random() > 0.2) },
    { id: 'h4', name: 'Coding', icon: '💻', streak: 30, completedToday: true, history: Array(30).fill(false).map((_, i) => i < 20 && Math.random() > 0.15) },
    { id: 'h5', name: 'Diet', icon: '🥗', streak: 5, completedToday: false, history: Array(30).fill(false).map((_, i) => i < 20 && Math.random() > 0.5) },
    { id: 'h6', name: 'Morning Routine', icon: '☀️', streak: 10, completedToday: false, history: Array(30).fill(false).map((_, i) => i < 20 && Math.random() > 0.35) },
  ],

  rewards: [
    { id: 'r1', name: 'Watch Netflix', xpCost: 100, unlocked: false, icon: '🎬' },
    { id: 'r2', name: 'Buy new headphones', xpCost: 500, unlocked: false, icon: '🎧' },
    { id: 'r3', name: 'Cheat meal', xpCost: 150, unlocked: false, icon: '🍕' },
    { id: 'r4', name: 'New sneakers', xpCost: 800, unlocked: false, icon: '👟' },
    { id: 'r5', name: 'Gaming session', xpCost: 200, unlocked: false, icon: '🎮' },
    { id: 'r6', name: 'Day off', xpCost: 1000, unlocked: false, icon: '🏖️' },
  ],

  leaderboard: [
    { rank: 1, name: 'SHADOW_MONARCH', level: 45, xp: 98500, weeklyScore: 2400, avatar: 'SM' },
    { rank: 2, name: 'IRON_FIST', level: 38, xp: 72000, weeklyScore: 2100, avatar: 'IF' },
    { rank: 3, name: 'VOID_WALKER', level: 34, xp: 61000, weeklyScore: 1950, avatar: 'VW' },
    { rank: 4, name: 'STEEL_MIND', level: 29, xp: 48000, weeklyScore: 1800, avatar: 'SM' },
    { rank: 5, name: 'HUNTER', level: 7, xp: 7420, weeklyScore: 850, avatar: 'HU' },
    { rank: 6, name: 'NOVA_BLADE', level: 22, xp: 35000, weeklyScore: 1500, avatar: 'NB' },
    { rank: 7, name: 'GRIND_LORD', level: 18, xp: 27000, weeklyScore: 1200, avatar: 'GL' },
    { rank: 8, name: 'APEX_RUNNER', level: 15, xp: 21000, weeklyScore: 980, avatar: 'AR' },
  ],

  penalty: { active: false, challenge: '', quote: '', failedTask: '' },

  goals: [
    { id: 'g1', title: 'Complete 100 missions', description: 'Finish 100 tasks across all categories', targetDate: '2026-06-01', xpReward: 500, status: 'in-progress' },
    { id: 'g2', title: 'Reach Level 20', description: 'Level up to 20 through consistent effort', targetDate: '2026-12-31', xpReward: 1000, status: 'pending' },
    { id: 'g3', title: '30-day gym streak', description: 'Hit the gym every day for 30 days', targetDate: '2026-04-30', xpReward: 300, status: 'in-progress' },
  ],

  completeTask: (taskId) => set((state) => {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return state;
    const newXP = state.currentXP + task.xpReward;
    const levelUp = newXP >= state.xpToNext;
    return {
      tasks: state.tasks.map(t => t.id === taskId ? { ...t, status: 'completed' as TaskStatus } : t),
      currentXP: levelUp ? newXP - state.xpToNext : newXP,
      level: levelUp ? state.level + 1 : state.level,
      totalXP: state.totalXP + task.xpReward,
      xpToNext: levelUp ? Math.floor(state.xpToNext * 1.2) : state.xpToNext,
    };
  }),

  failTask: (taskId) => set((state) => {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return state;
    return {
      tasks: state.tasks.map(t => t.id === taskId ? { ...t, status: 'failed' as TaskStatus } : t),
      penalty: {
        active: true,
        challenge: PUNISHMENTS[Math.floor(Math.random() * PUNISHMENTS.length)],
        quote: QUOTES[Math.floor(Math.random() * QUOTES.length)],
        failedTask: task.title,
      },
    };
  }),

  moveTask: (taskId, status) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, status } : t),
  })),

  toggleHabit: (habitId) => set((state) => ({
    habits: state.habits.map(h => h.id === habitId ? {
      ...h,
      completedToday: !h.completedToday,
      streak: !h.completedToday ? h.streak + 1 : h.streak - 1,
    } : h),
    currentXP: state.currentXP + 10,
    totalXP: state.totalXP + 10,
  })),

  unlockReward: (rewardId) => set((state) => {
    const reward = state.rewards.find(r => r.id === rewardId);
    if (!reward || state.totalXP < reward.xpCost) return state;
    return {
      rewards: state.rewards.map(r => r.id === rewardId ? { ...r, unlocked: true } : r),
      totalXP: state.totalXP - reward.xpCost,
    };
  }),

  dismissPenalty: () => set({ penalty: { active: false, challenge: '', quote: '', failedTask: '' } }),

  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, { ...task, id: Date.now().toString(), status: 'todo' }],
  })),

  addGoal: (goal) => set((state) => ({
    goals: [...state.goals, { ...goal, id: Date.now().toString(), status: 'pending' as GoalStatus }],
  })),

  updateGoalStatus: (goalId, status) => set((state) => ({
    goals: state.goals.map(g => g.id === goalId ? { ...g, status } : g),
  })),
}));
