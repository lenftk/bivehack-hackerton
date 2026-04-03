// src/app/hackathons/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useAppStore } from "@/store/useAppStore";
import { Calendar, ChevronRight, FilterX } from "lucide-react";

// 상태 배지 색상 및 텍스트 매핑 (다크모드 색상 추가)
const STATUS_MAP: Record<string, { label: string; color: string }> = {
  ongoing: { label: "진행중", color: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800" },
  upcoming: { label: "예정", color: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800" },
  ended: { label: "종료", color: "bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700" },
};

export default function HackathonsPage() {
  const { hackathons } = useAppStore();
  const [mounted, setMounted] = useState(false);

  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [tagFilter, setTagFilter] = useState<string>("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    hackathons.forEach((h) => h.tags?.forEach((t: string) => tags.add(t)));
    return Array.from(tags);
  }, [hackathons]);

  const filteredHackathons = useMemo(() => {
    return hackathons.filter((h) => {
      const matchStatus = statusFilter === "all" || h.status === statusFilter;
      const matchTag = tagFilter === "all" || (h.tags && h.tags.includes(tagFilter));
      return matchStatus && matchTag;
    });
  }, [hackathons, statusFilter, tagFilter]);

  if (!mounted) {
    return <div className="text-center py-20 animate-pulse text-gray-500 dark:text-gray-400">데이터를 불러오는 중입니다...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* 헤더 및 필터 영역 */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">해커톤 목록</h1>
          <p className="text-gray-500 dark:text-gray-400 transition-colors">당신의 열정을 불태울 대회를 찾아보세요.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            className="bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm py-2 px-3 outline-none transition-colors cursor-pointer"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">모든 상태</option>
            <option value="ongoing">진행중</option>
            <option value="upcoming">예정</option>
            <option value="ended">종료</option>
          </select>

          <select
            className="bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm py-2 px-3 outline-none transition-colors cursor-pointer"
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
          >
            <option value="all">모든 태그</option>
            {allTags.map((tag) => (
              <option key={tag} value={tag}>#{tag}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 리스트 렌더링 영역 */}
      {filteredHackathons.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {filteredHackathons.map((hackathon) => {
            const statusInfo = STATUS_MAP[hackathon.status] || { label: "알 수 없음", color: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300" };
            const d = new Date(hackathon.period.submissionDeadlineAt);
            const dateString = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;

            return (
              <Link key={hackathon.slug} href={`/hackathons/${hackathon.slug}`}>
                <div className="flex flex-col md:flex-row bg-white dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all p-5 gap-6 group cursor-pointer">
                  {/* 썸네일 */}
                  <div className="w-full md:w-48 h-32 rounded-xl flex-shrink-0 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/40 dark:to-purple-900/40 flex items-center justify-center overflow-hidden border border-transparent dark:border-gray-800 transition-colors">
                    {hackathon.thumbnailUrl ? (
                      <img src={hackathon.thumbnailUrl} alt={hackathon.title} className="w-full h-full object-cover opacity-80 dark:opacity-70" onError={(e) => e.currentTarget.style.display = 'none'} />
                    ) : (
                      <span className="text-gray-400 dark:text-gray-600 font-bold">No Image</span>
                    )}
                  </div>

                  <div className="flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border transition-colors ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                        <div className="flex gap-1.5">
                          {hackathon.tags?.map((tag: string) => (
                            <span key={tag} className="text-xs text-gray-500 dark:text-gray-400 font-medium transition-colors">#{tag}</span>
                          ))}
                        </div>
                      </div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                        {hackathon.title}
                      </h2>
                    </div>

                    <div className="flex items-center justify-between mt-4 border-t border-gray-100 dark:border-gray-800 pt-4 transition-colors">
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 gap-2 transition-colors">
                        <Calendar className="w-4 h-4" />
                        <span>마감일 : {dateString}</span>
                      </div>
                      <div className="flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 transition-colors">
                        상세보기 <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-gray-900/50 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 transition-colors">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4 transition-colors">
            <FilterX className="w-8 h-8 text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 transition-colors">검색 결과가 없습니다.</h3>
          <p className="text-gray-500 dark:text-gray-400 transition-colors">선택하신 조건에 맞는 해커톤을 찾지 못했어요. 필터를 초기화해보세요!</p>
          <button
            onClick={() => { setStatusFilter("all"); setTagFilter("all"); }}
            className="mt-6 px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
          >
            필터 초기화
          </button>
        </div>
      )}
    </div>
  );
}