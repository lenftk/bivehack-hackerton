// src/components/Header.tsx
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Trophy, Code, Users, Search, Moon, Sun, LogIn, LogOut } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useAppStore } from '@/store/useAppStore';

export default function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { currentUser, login, logout } = useAppStore();

  const [mounted, setMounted] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginName, setLoginName] = useState('');
  const [loginSkills, setLoginSkills] = useState('');

  useEffect(() => setMounted(true), []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName) return;
    const skillsArray = loginSkills.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    login(loginName, skillsArray);
    setIsLoginModalOpen(false);
  };

  const navLinks = [
    { name: '해커톤 목록', href: '/hackathons', icon: Search },
    { name: '팀 찾기', href: '/camp', icon: Users },
    { name: '랭킹 보기', href: '/rankings', icon: Trophy },
  ];

  // 해결: return을 <> (Fragment)로 감싸고 모달을 header 태그 밖으로 뺐습니다.
  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-md dark:border-gray-800 transition-colors">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600 dark:text-blue-400">
            <Code className="h-6 w-6" /> <span>VibeHack</span>
          </Link>

          <nav className="hidden md:flex gap-6">
            {navLinks.map((link) => {
              const isActive = pathname.startsWith(link.href);
              const Icon = link.icon;
              return (
                <Link key={link.name} href={link.href} className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400 ${isActive ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 py-5' : 'text-gray-600 dark:text-gray-300'}`}>
                  <Icon className="h-4 w-4" /> {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            {mounted && (
              <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors">
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}

            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:block text-sm">
                  <span className="font-bold text-gray-900 dark:text-white">{currentUser.name}</span>님
                </div>
                <button onClick={logout} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 rounded-full" title="로그아웃">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button onClick={() => setIsLoginModalOpen(true)} className="flex items-center gap-1 text-sm font-bold bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-full hover:opacity-80 transition-opacity">
                <LogIn className="w-4 h-4" /> 로그인
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 가상 로그인 모달 (header 밖으로 이동하여 z-50 적용) */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
          <form onSubmit={handleLogin} className="bg-white dark:bg-gray-900 p-6 rounded-3xl w-full max-w-sm shadow-2xl border dark:border-gray-800">
            <h2 className="text-xl font-bold mb-4 dark:text-white">가상 세션 로그인</h2>
            <p className="text-sm text-gray-500 mb-6">보안 뷰(수정 권한/블라인드 해제) 및 Vibe Match 테스트를 위한 모달입니다.</p>

            <label className="block text-sm font-bold mb-1 dark:text-gray-200">닉네임</label>
            <input type="text" value={loginName} onChange={e => setLoginName(e.target.value)} className="w-full p-3 mb-4 border rounded-xl dark:bg-gray-800 dark:border-gray-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500" placeholder="예: 바이브해커" required />

            <label className="block text-sm font-bold mb-1 dark:text-gray-200">보유 기술 (쉼표로 구분)</label>
            <input type="text" value={loginSkills} onChange={e => setLoginSkills(e.target.value)} className="w-full p-3 mb-8 border rounded-xl dark:bg-gray-800 dark:border-gray-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500" placeholder="예: Frontend, React, Figma" />

            <div className="flex gap-3">
              <button type="button" onClick={() => setIsLoginModalOpen(false)} className="flex-1 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">취소</button>
              <button type="submit" className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors">접속하기</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}