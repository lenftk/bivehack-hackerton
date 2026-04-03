// src/app/camp/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { Users, Plus, ExternalLink, Flame, Search, X, Lock, Sparkles } from "lucide-react";

function CampContent() {
  const searchParams = useSearchParams();
  const initHackathonSlug = searchParams.get("hackathon") || "all";

  const { teams, hackathons, addTeam, toggleTeamStatus, currentUser, incrementTeamClick } = useAppStore();
  const [mounted, setMounted] = useState(false);
  const [filterSlug, setFilterSlug] = useState(initHackathonSlug);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formHackathon, setFormHackathon] = useState(initHackathonSlug === "all" ? "" : initHackathonSlug);
  const [formName, setFormName] = useState("");
  const [formIntro, setFormIntro] = useState("");
  const [formLookingFor, setFormLookingFor] = useState("");
  const [formContact, setFormContact] = useState("");

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="p-20 text-center font-bold text-gray-500 dark:text-gray-400 animate-pulse">로딩중...</div>;

  const filteredTeams = filterSlug === "all" ? teams : teams.filter((t) => t.hackathonSlug === filterSlug);

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return alert("팀을 생성하려면 로그인이 필요합니다!");

    addTeam({
      hackathonSlug: formHackathon || null,
      name: formName,
      memberCount: 1,
      lookingFor: formLookingFor.split(",").map(s => s.trim()).filter(Boolean),
      intro: formIntro,
      contact: { type: "link", url: formContact || "#" }
    });
    setIsModalOpen(false);
    setFormName(""); setFormIntro(""); setFormLookingFor(""); setFormContact("");
    alert("팀 모집글이 성공적으로 등록되었습니다! 🎉");
  };

  const handleContactClick = (teamCode: string, url: string) => {
    incrementTeamClick(teamCode);
    window.open(url, '_blank');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-3xl text-white shadow-lg">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3 mb-2"><Users className="w-8 h-8" /> 팀원 모집 (Camp)</h1>
          <p className="text-blue-100 opacity-90">로그인하여 보안 뷰를 해제하고, 나와 딱 맞는 팀을 찾아보세요!</p>
        </div>
        <button onClick={() => currentUser ? setIsModalOpen(true) : alert('팀을 모집하려면 우측 상단에서 가상 로그인을 진행해주세요!')} className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-50 transition-colors shadow-sm whitespace-nowrap">
          <Plus className="w-5 h-5" /> 새 팀 모집하기
        </button>
      </div>

      <div className="flex items-center gap-3 bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm transition-colors">
        <Search className="w-5 h-5 text-gray-400 dark:text-gray-500" />

        {/* src/app/camp/page.tsx 중간의 select 영역 */}

        <select
          value={filterSlug}
          onChange={(e) => setFilterSlug(e.target.value)}
          className="bg-transparent border-none text-gray-700 dark:text-gray-200 font-medium focus:ring-0 cursor-pointer w-full outline-none"
        >
          <option value="all" className="dark:bg-gray-900 dark:text-white">모든 해커톤의 팀 보기</option>
          <option value="none" className="dark:bg-gray-900 dark:text-white">해커톤 미지정 (자유 모임)</option>
          {hackathons.map((h) => (
            <option key={h.slug} value={h.slug} className="dark:bg-gray-900 dark:text-white">
              {h.title}
            </option>
          ))}
        </select>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTeams.length > 0 ? (
          filteredTeams.map((team) => {
            const linkedHackathon = hackathons.find(h => h.slug === team.hackathonSlug);
            const isAuthor = currentUser?.name === team.author;
            const isHot = (team.clickCount || 0) >= 3;
            const isMatch = currentUser && team.lookingFor?.some((pos: string) => currentUser.skills.includes(pos.toLowerCase()));
            const isBlurred = !currentUser || (!isAuthor && !team.isOpen);

            return (
              <div key={team.teamCode} className={`bg-white dark:bg-gray-900 rounded-2xl border ${team.isOpen ? 'border-gray-200 dark:border-gray-700 hover:border-blue-400' : 'border-gray-200 opacity-70 bg-gray-50 dark:bg-gray-800 dark:border-gray-800'} p-6 transition-all shadow-sm relative overflow-hidden flex flex-col`}>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-wrap gap-2">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${team.isOpen ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>
                      {team.isOpen ? '🟢 모집중' : '⚫ 모집마감'}
                    </span>
                    {isHot && (
                      <span className="px-3 py-1 text-xs font-bold rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 flex items-center gap-1 animate-pulse">
                        <Flame className="w-3 h-3" /> HOT
                      </span>
                    )}
                    {isMatch && team.isOpen && (
                      <span className="px-3 py-1 text-xs font-bold rounded-full bg-purple-100 text-purple-700 border border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800/50 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Vibe Match!
                      </span>
                    )}
                  </div>

                  {isAuthor && (
                    <button onClick={() => toggleTeamStatus(team.teamCode)} className="text-xs font-bold text-gray-400 hover:text-blue-600 dark:text-gray-500 dark:hover:text-blue-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded transition-colors">
                      {team.isOpen ? '내 팀 마감하기' : '다시 열기'}
                    </button>
                  )}
                </div>

                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1 transition-colors">{team.name}</h2>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-4 line-clamp-1 transition-colors">
                  {linkedHackathon ? `🎯 ${linkedHackathon.title}` : '🎯 자유주제 / 해커톤 미지정'}
                </p>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 flex-1 line-clamp-3 transition-colors">{team.intro}</p>

                <div className="space-y-4 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {team.lookingFor?.map((pos: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-md font-medium transition-colors">#{pos}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800 transition-colors">
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-medium transition-colors">작성자: {team.author} ({team.clickCount || 0} hits)</span>

                    {isBlurred ? (
                      <div className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 text-sm font-bold rounded-lg cursor-not-allowed transition-colors">
                        <Lock className="w-4 h-4" /> 비공개 (로그인)
                      </div>
                    ) : team.isOpen || isAuthor ? (
                      <button onClick={() => handleContactClick(team.teamCode, team.contact?.url)} className="flex items-center gap-1.5 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-bold rounded-lg hover:opacity-80 transition-opacity">
                        연락하기 <ExternalLink className="w-4 h-4" />
                      </button>
                    ) : (
                      <span className="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-sm font-bold rounded-lg cursor-not-allowed transition-colors">모집 마감</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl bg-gray-50 dark:bg-gray-800/50 transition-colors">
            <Users className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3 transition-colors" />
            <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-1 transition-colors">아직 등록된 팀이 없습니다</h3>
          </div>
        )}
      </div>

      {/* 🛑 여기서부터가 삭제되었던 '팀 생성 모달' 부활 구역입니다! */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-900 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border dark:border-gray-800">
            <div className="px-6 py-4 border-b dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
              <h2 className="text-xl font-bold flex items-center gap-2 dark:text-white"><Plus className="text-blue-600 dark:text-blue-400" /> 팀 모집글 작성</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"><X className="w-6 h-6" /></button>
            </div>

            <form onSubmit={handleCreateTeam} className="p-6 space-y-5 overflow-y-auto">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">참여할 해커톤 (선택)</label>
                <select value={formHackathon} onChange={(e) => setFormHackathon(e.target.value)} className="w-full px-4 py-3 border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm transition-colors cursor-pointer">
                  <option value="">-- 연결하지 않음 (자유 모집) --</option>
                  {hackathons.map((h) => <option key={h.slug} value={h.slug}>{h.title}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">팀명 <span className="text-red-500">*</span></label>
                <input type="text" value={formName} onChange={(e) => setFormName(e.target.value)} placeholder="예: 무적의 바이브코더들" className="w-full px-4 py-3 border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-colors" required />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">팀 소개 <span className="text-red-500">*</span></label>
                <textarea value={formIntro} onChange={(e) => setFormIntro(e.target.value)} placeholder="어떤 프로젝트를 할지, 어떤 분위기인지 적어주세요!" className="w-full px-4 py-3 border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-colors" rows={4} required></textarea>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">모집 포지션</label>
                <input type="text" value={formLookingFor} onChange={(e) => setFormLookingFor(e.target.value)} placeholder="예: Frontend, Designer (쉼표로 구분)" className="w-full px-4 py-3 border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-colors" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">연락 링크 (오픈카톡 등)</label>
                <input type="url" value={formContact} onChange={(e) => setFormContact(e.target.value)} placeholder="https://open.kakao.com/o/..." className="w-full px-4 py-3 border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-colors" />
              </div>

              <div className="pt-4 border-t dark:border-gray-800 flex gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">취소</button>
                <button type="submit" className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors">작성 완료</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CampPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center font-bold text-gray-500 dark:text-gray-400 animate-pulse">팀 목록을 불러오는 중입니다...</div>}>
      <CampContent />
    </Suspense>
  );
}