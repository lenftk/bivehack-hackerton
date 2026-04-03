// src/app/page.tsx
"use client";

import Link from "next/link";
import { Search, Users, Trophy, ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  const menus = [
    {
      title: "해커톤 보러가기",
      description: "현재 진행 중이거나 예정된 해커톤을 탐색하고 참여해 보세요.",
      href: "/hackathons",
      icon: Search,
      color: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
      borderColor: "border-blue-200 hover:border-blue-400 dark:border-blue-900/50 dark:hover:border-blue-500",
    },
    {
      title: "팀 찾기 (Camp)",
      description: "함께 아이디어를 실현할 든든한 팀원들을 모집하거나 합류하세요.",
      href: "/camp",
      icon: Users,
      color: "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400",
      borderColor: "border-green-200 hover:border-green-400 dark:border-green-900/50 dark:hover:border-green-500",
    },
    {
      title: "랭킹 보기",
      description: "글로벌 랭킹보드에서 내 순위와 다른 개발자들의 점수를 확인하세요.",
      href: "/rankings",
      icon: Trophy,
      color: "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
      borderColor: "border-purple-200 hover:border-purple-400 dark:border-purple-900/50 dark:hover:border-purple-500",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-12 animate-in fade-in duration-500">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 text-sm font-semibold mb-4 transition-colors">
          <Sparkles className="w-4 h-4" />
          <span>VibeHack 정식 오픈!</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white transition-colors">
          당신의 아이디어를 <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            현실로 만들어보세요
          </span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto transition-colors">
          명세서만 남겨진 프로젝트부터 글로벌 경량화 모델 대회까지. <br />
          지금 바로 도전하고 당신의 개발 역량을 증명하세요.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {menus.map((menu) => {
          const Icon = menu.icon;
          return (
            <Link key={menu.href} href={menu.href}>
              <div
                className={`flex flex-col h-full p-8 rounded-2xl border-2 bg-white dark:bg-gray-900 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 group ${menu.borderColor}`}
              >
                <div className={`p-4 rounded-xl w-fit mb-6 transition-colors ${menu.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                  {menu.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 flex-1 transition-colors">{menu.description}</p>
                <div className="mt-6 flex items-center font-semibold text-sm text-gray-700 dark:text-gray-300 group-hover:gap-2 transition-all">
                  <span>바로가기</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}