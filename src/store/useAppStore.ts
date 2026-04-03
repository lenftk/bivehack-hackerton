// src/store/useAppStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockHackathons, mockDetails, mockLeaderboards, mockTeams } from '@/data/mock';

interface AppState {
  hackathons: any[];
  details: any[];
  leaderboards: any[];
  teams: any[];
  submissions: any[];
  isInitialized: boolean;

  // 👉 가상 로그인 세션 관리
  currentUser: { name: string; skills: string[] } | null;
  login: (name: string, skills: string[]) => void;
  logout: () => void;

  initializeDb: () => void;
  submitProject: (hackathonSlug: string, teamName: string, memo: string) => void;
  addTeam: (teamData: any) => void;
  toggleTeamStatus: (teamCode: string) => void;

  // 👉 Hot 뱃지를 위한 클릭 카운트 증가 함수
  incrementTeamClick: (teamCode: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      hackathons: [], details: [], leaderboards: [], teams: [], submissions: [], isInitialized: false,
      currentUser: null,

      login: (name, skills) => set({ currentUser: { name, skills } }),
      logout: () => set({ currentUser: null }),

      initializeDb: () => {
        if (!get().isInitialized) {
          // 초기 mockTeams에 author와 clickCount 부여
          const teamsWithMeta = mockTeams.map(t => ({ ...t, author: 'admin', clickCount: 0 }));
          set({ hackathons: mockHackathons, details: mockDetails, leaderboards: mockLeaderboards, teams: teamsWithMeta, isInitialized: true });
        }
      },

      submitProject: (hackathonSlug, teamName, memo) => { /* 기존 로직 동일하므로 생략하지 않고 유지 */
        set((state) => {
          const newSubmission = { id: Date.now(), hackathonSlug, teamName, memo, submittedAt: new Date().toISOString() };
          const leaderboardIndex = state.leaderboards.findIndex(lb => lb.hackathonSlug === hackathonSlug);
          let updatedLeaderboards = [...state.leaderboards];
          const randomScore = Number((Math.random() * 30 + 70).toFixed(1));
          const newEntry = { rank: 0, teamName, score: randomScore, submittedAt: new Date().toISOString() };

          if (leaderboardIndex >= 0) {
            const currentEntries = [...updatedLeaderboards[leaderboardIndex].entries, newEntry];
            currentEntries.sort((a, b) => b.score - a.score);
            currentEntries.forEach((entry, idx) => entry.rank = idx + 1);
            updatedLeaderboards[leaderboardIndex] = { ...updatedLeaderboards[leaderboardIndex], entries: currentEntries, updatedAt: new Date().toISOString() };
          } else {
            updatedLeaderboards.push({ hackathonSlug, updatedAt: new Date().toISOString(), entries: [{ ...newEntry, rank: 1 }] });
          }
          return { submissions: [...state.submissions, newSubmission], leaderboards: updatedLeaderboards };
        });
      },

      addTeam: (teamData) => set((state) => ({
        teams: [{
          ...teamData,
          teamCode: `T-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
          createdAt: new Date().toISOString(),
          isOpen: true,
          author: state.currentUser?.name || 'Guest', // 작성자 저장
          clickCount: 0 // 초기 클릭수 0
        }, ...state.teams]
      })),

      toggleTeamStatus: (teamCode) => set((state) => ({
        teams: state.teams.map(t => t.teamCode === teamCode ? { ...t, isOpen: !t.isOpen } : t)
      })),

      incrementTeamClick: (teamCode) => set((state) => ({
        teams: state.teams.map(t => t.teamCode === teamCode ? { ...t, clickCount: (t.clickCount || 0) + 1 } : t)
      }))
    }),
    { name: 'vibehack-storage' }
  )
);