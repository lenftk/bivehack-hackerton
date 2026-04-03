// src/app/hackathons/[slug]/page.tsx
"use client";

import { useState, useEffect, use } from "react";
import { useAppStore } from "@/store/useAppStore";
import Link from "next/link";
import { CheckCircle2, AlertCircle, CalendarClock, Users, Trophy, UploadCloud } from "lucide-react";

export default function HackathonDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  const { hackathons, details, leaderboards, submitProject } = useAppStore();
  const [mounted, setMounted] = useState(false);

  const [teamName, setTeamName] = useState("");
  const [memo, setMemo] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="p-20 text-center font-bold text-gray-500 dark:text-gray-400 animate-pulse">데이터를 불러오는 중입니다...</div>;

  const baseInfo = hackathons.find((h) => h.slug === slug);
  const detailInfo = details.find((d) => d.slug === slug);
  const leaderboardInfo = leaderboards.find((l) => l.hackathonSlug === slug);

  if (!baseInfo || !detailInfo) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">해커톤을 찾을 수 없습니다</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">URL을 확인하시거나 삭제된 대회인지 확인해 주세요.</p>
        <Link href="/hackathons" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const { sections } = detailInfo;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName) return alert("팀명(또는 참가자명)을 입력해주세요!");
    submitProject(slug, teamName, memo);
    setIsSubmitted(true);
    setTeamName("");
    setMemo("");
    alert("제출이 완료되었습니다! 리더보드를 확인해보세요.");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      {/* 헤더 섹션 */}
      <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 dark:bg-blue-900/20 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2 opacity-50"></div>
        <div className="flex gap-2 mb-4">
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 rounded-full text-sm font-bold">
            {baseInfo.status === 'ongoing' ? '진행중' : baseInfo.status === 'upcoming' ? '예정' : '종료'}
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 transition-colors">{baseInfo.title}</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 transition-colors">{sections.overview?.summary}</p>
        <div className="flex flex-wrap gap-2">
          {baseInfo.tags?.map((tag: string) => (
            <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-lg text-sm font-medium transition-colors">#{tag}</span>
          ))}
        </div>
      </div>

      {/* 1. 개요(Overview) & 안내(Info) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2 dark:text-white transition-colors"><CheckCircle2 className="text-blue-500 w-6 h-6" /> 안내 및 규정</h2>
        <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 transition-colors">
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
            {sections.info?.notice?.map((notice: string, idx: number) => (
              <li key={idx}>{notice}</li>
            ))}
            <li className="font-semibold mt-4 pt-2 border-t border-gray-200 dark:border-gray-700">
              최대 팀 인원: {sections.overview?.teamPolicy?.maxTeamSize}명
              ({sections.overview?.teamPolicy?.allowSolo ? "개인 참가 가능" : "개인 참가 불가"})
            </li>
          </ul>
        </div>
      </section>

      {/* 2. 평가(Eval) & 상금(Prize) */}
      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-3 transition-colors">
          <h2 className="text-xl font-bold flex items-center gap-2 dark:text-white"><Trophy className="text-yellow-500 w-5 h-5" /> 평가 기준 ({sections.eval?.metricName})</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{sections.eval?.description}</p>
        </section>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-3 transition-colors">
          <h2 className="text-xl font-bold flex items-center gap-2 dark:text-white"><Trophy className="text-green-500 w-5 h-5" /> 상금 안내</h2>
          <ul className="space-y-3">
            {sections.prize?.items?.map((item: any) => (
              <li key={item.place} className="flex justify-between items-center border-b dark:border-gray-800 pb-2 last:border-0 text-gray-700 dark:text-gray-300">
                <span className="font-bold flex items-center gap-2">
                  {item.place === '1st' && '🥇'} {item.place === '2nd' && '🥈'} {item.place === '3rd' && '🥉'} {item.place}
                </span>
                <span className="font-bold text-gray-900 dark:text-white">{item.amountKRW.toLocaleString()}원</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 3. 일정(Schedule) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2 dark:text-white transition-colors"><CalendarClock className="text-blue-500 w-6 h-6" /> 대회 일정</h2>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm transition-colors">
          <div className="space-y-6">
            {sections.schedule?.milestones?.map((ms: any, idx: number) => {
              const d = new Date(ms.at);
              const dateStr = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
              return (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="flex flex-col items-center mt-1">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    {idx !== sections.schedule.milestones.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700 mt-2 min-h-8"></div>
                    )}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white text-lg">{ms.name}</div>
                    <time className="text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded mt-1 inline-block">{dateStr}</time>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 팀(Teams) */}
      {sections.teams?.campEnabled && (
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-8 rounded-3xl border border-blue-100 dark:border-blue-800/50 flex flex-col md:flex-row items-center justify-between gap-6 transition-colors">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-2 dark:text-white"><Users className="text-blue-600 dark:text-blue-400 w-6 h-6" /> 팀 빌딩 (Camp)</h2>
            <p className="text-blue-800 dark:text-blue-300">함께할 팀원을 찾고 계신가요? 모집글을 올리거나 마음에 드는 팀에 합류하세요.</p>
          </div>
          <Link href={`/camp?hackathon=${slug}`} className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 whitespace-nowrap shadow-md hover:shadow-lg transition-all active:scale-95">
            이 해커톤 팀 찾기 →
          </Link>
        </section>
      )}

      {/* 5. 제출(Submit) */}
      <section className="space-y-4" id="submit">
        <h2 className="text-2xl font-bold flex items-center gap-2 dark:text-white transition-colors"><UploadCloud className="text-blue-500 w-6 h-6" /> 결과물 제출</h2>
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-5 transition-colors">
          <div className="p-4 bg-orange-50 dark:bg-orange-900/20 text-orange-800 dark:text-orange-300 rounded-xl text-sm leading-relaxed border border-orange-100 dark:border-orange-800/50">
            <span className="font-bold block mb-1">💡 제출 가이드</span>
            {sections.submit?.guide?.map((g: string, i: number) => <p key={i}>- {g}</p>) || <p>- 규정에 맞는 파일을 제출해주세요.</p>}
            <p className="mt-2 font-medium">📌 허용 확장자: {sections.submit?.allowedArtifactTypes?.join(", ")}</p>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">팀명 (또는 참가자명) <span className="text-red-500">*</span></label>
            <input type="text" value={teamName} onChange={(e) => setTeamName(e.target.value)} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-colors" placeholder="등록하신 팀명을 입력해주세요" required />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">첨부 파일 <span className="text-gray-400 dark:text-gray-500 font-normal ml-2">(더미 UI)</span></label>
            <div className="w-full px-4 py-8 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 cursor-not-allowed transition-colors">
              <UploadCloud className="w-8 h-8 mb-2 opacity-50" />
              <p className="text-sm font-medium">클릭하여 파일 업로드 (비활성화)</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">메모 (선택)</label>
            <textarea value={memo} onChange={(e) => setMemo(e.target.value)} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-colors resize-none" rows={3} placeholder="심사위원에게 남길 메모를 적어주세요"></textarea>
          </div>

          <button type="submit" disabled={isSubmitted} className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all active:scale-[0.98] ${isSubmitted ? 'bg-green-500 hover:bg-green-600 dark:bg-green-600' : 'bg-gray-900 hover:bg-gray-800 dark:bg-blue-600 dark:hover:bg-blue-700'}`}>
            {isSubmitted ? "제출 완료! 🎉" : "최종 제출하기"}
          </button>
        </form>
      </section>

      {/* 6. 리더보드(Leaderboard) */}
      <section className="space-y-4" id="leaderboard">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-2">
          <h2 className="text-2xl font-bold flex items-center gap-2 dark:text-white transition-colors"><Trophy className="text-blue-500 w-6 h-6" /> 리더보드</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full font-medium transition-colors">
            최근 업데이트: {leaderboardInfo?.updatedAt ? new Date(leaderboardInfo.updatedAt).toLocaleString() : '기록 없음'}
          </span>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm transition-colors">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800 text-sm transition-colors">
                  <th className="px-6 py-4 font-bold text-gray-700 dark:text-gray-300 w-24">순위</th>
                  <th className="px-6 py-4 font-bold text-gray-700 dark:text-gray-300">팀명</th>
                  <th className="px-6 py-4 font-bold text-gray-700 dark:text-gray-300 text-right">최종 점수</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {leaderboardInfo?.entries?.length > 0 ? (
                  leaderboardInfo.entries.map((entry: any, idx: number) => (
                    <tr key={idx} className="hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-colors group">
                      <td className="px-6 py-4 font-black text-lg text-gray-900 dark:text-white">
                        {entry.rank === 1 ? '🥇 1' : entry.rank === 2 ? '🥈 2' : entry.rank === 3 ? '🥉 3' : entry.rank}
                      </td>
                      <td className="px-6 py-4 font-bold text-gray-800 dark:text-gray-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{entry.teamName}</td>
                      <td className="px-6 py-4 text-right font-mono text-blue-600 dark:text-blue-400 font-bold text-lg">{entry.score}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="px-6 py-16 text-center">
                      <div className="flex flex-col items-center justify-center text-gray-400 dark:text-gray-500">
                        <Trophy className="w-10 h-10 mb-2 opacity-50" />
                        <p className="font-medium">아직 제출된 기록이 없습니다.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}