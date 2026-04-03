// src/app/rankings/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import { useAppStore } from "@/store/useAppStore";
import { Trophy, Medal, CalendarDays, Crown, TrendingUp } from "lucide-react";

type TimeFilter = "all" | "7days" | "30days";

export default function RankingsPage() {
  const { leaderboards } = useAppStore();
  const [mounted, setMounted] = useState(false);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  const globalRankings = useMemo(() => {
    const aggregated: Record<string, { points: number; participateCount: number }> = {};
    const now = new Date().getTime();

    leaderboards.forEach((lb) => {
      lb.entries?.forEach((entry: any) => {
        const submitDate = entry.submittedAt ? new Date(entry.submittedAt).getTime() : 0;
        const diffDays = (now - submitDate) / (1000 * 3600 * 24);

        if (timeFilter === "7days" && diffDays > 7) return;
        if (timeFilter === "30days" && diffDays > 30) return;

        if (!aggregated[entry.teamName]) {
          aggregated[entry.teamName] = { points: 0, participateCount: 0 };
        }
        aggregated[entry.teamName].points += entry.score;
        aggregated[entry.teamName].participateCount += 1;
      });
    });

    return Object.entries(aggregated)
      .map(([nickname, data]) => ({
        nickname,
        points: Number(data.points.toFixed(1)),
        participateCount: data.participateCount,
      }))
      .sort((a, b) => b.points - a.points)
      .map((item, index) => ({ ...item, rank: index + 1 }));
  }, [leaderboards, timeFilter]);

  if (!mounted) return <div className="p-20 text-center font-bold text-gray-500 dark:text-gray-400 animate-pulse">랭킹을 집계하는 중입니다...</div>;

  const top3 = globalRankings.slice(0, 3);
  const others = globalRankings.slice(3);

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      {/* 헤더 및 필터 영역 */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-50 dark:bg-yellow-900/20 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3"></div>
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold flex items-center gap-3 mb-3 text-gray-900 dark:text-white transition-colors">
            <Trophy className="w-8 h-8 text-yellow-500" /> 글로벌 랭킹
          </h1>
          <p className="text-gray-600 dark:text-gray-400 font-medium transition-colors">
            해커톤에 참여하고 결과물을 제출하여 명예의 전당에 이름을 올리세요!
          </p>
        </div>

        <div className="flex items-center bg-gray-100 dark:bg-gray-800 p-1.5 rounded-xl shadow-inner border border-gray-200 dark:border-gray-700 self-start md:self-auto transition-colors">
          {[
            { id: "all", label: "전체 기간" },
            { id: "30days", label: "최근 30일" },
            { id: "7days", label: "최근 7일" },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setTimeFilter(f.id as TimeFilter)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${timeFilter === f.id
                  ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {globalRankings.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-gray-300 dark:border-gray-700 rounded-3xl bg-gray-50 dark:bg-gray-800/50 transition-colors">
          <CalendarDays className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-1 transition-colors">집계된 랭킹 데이터가 없습니다</h3>
          <p className="text-gray-500 dark:text-gray-400 transition-colors">선택한 기간 내에 제출된 해커톤 결과물이 없습니다.</p>
        </div>
      ) : (
        <>
          {/* Top 3 명예의 전당 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 pt-6">
            {top3.map((user) => {
              const isFirst = user.rank === 1;
              return (
                <div
                  key={user.nickname}
                  className={`relative flex flex-col items-center p-6 rounded-3xl border transition-colors ${isFirst
                      ? "bg-gradient-to-b from-yellow-50 to-white dark:from-yellow-900/30 dark:to-gray-900 border-yellow-300 dark:border-yellow-700/50 shadow-md md:-translate-y-6"
                      : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 shadow-sm"
                    }`}
                >
                  {isFirst && <Crown className="absolute -top-5 text-yellow-500 w-10 h-10 drop-shadow-sm" />}
                  <div className={`w-14 h-14 flex items-center justify-center rounded-full text-2xl mb-4 shadow-sm transition-colors ${user.rank === 1 ? "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-600 dark:text-yellow-400" : user.rank === 2 ? "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400" : "bg-orange-50 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400"
                    }`}>
                    {user.rank === 1 ? "🥇" : user.rank === 2 ? "🥈" : "🥉"}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 line-clamp-1 break-all text-center transition-colors">
                    {user.nickname}
                  </h3>
                  <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mb-4 transition-colors">
                    <TrendingUp className="w-4 h-4" />
                    <span>참여 {user.participateCount}회</span>
                  </div>
                  <div className={`px-4 py-2 rounded-xl font-mono text-lg font-black w-full text-center transition-colors ${isFirst ? "bg-yellow-500 dark:bg-yellow-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
                    }`}>
                    {user.points.toLocaleString()} pts
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4위 이하 글로벌 랭킹 리스트 */}
          {others.length > 0 && (
            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm transition-colors">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800 transition-colors">
                    <th className="px-6 py-4 font-bold text-gray-500 dark:text-gray-400 w-24 text-center">Rank</th>
                    <th className="px-6 py-4 font-bold text-gray-500 dark:text-gray-400">닉네임 / 팀명</th>
                    <th className="px-6 py-4 font-bold text-gray-500 dark:text-gray-400 text-center">참여 횟수</th>
                    <th className="px-6 py-4 font-bold text-gray-500 dark:text-gray-400 text-right">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {others.map((user) => (
                    <tr key={user.nickname} className="hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-colors">
                      <td className="px-6 py-4 font-bold text-gray-500 dark:text-gray-400 text-center transition-colors">{user.rank}</td>
                      <td className="px-6 py-4 font-bold text-gray-800 dark:text-gray-200 transition-colors">{user.nickname}</td>
                      <td className="px-6 py-4 text-center text-sm font-medium text-gray-500 dark:text-gray-400 transition-colors">{user.participateCount}회</td>
                      <td className="px-6 py-4 text-right font-mono text-blue-600 dark:text-blue-400 font-bold transition-colors">{user.points.toLocaleString()} pts</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}