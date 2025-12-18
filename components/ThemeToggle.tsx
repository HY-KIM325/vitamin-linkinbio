'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { trackThemeChange } from '@/lib/analytics';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // 저장된 테마 또는 시스템 설정 확인
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    
    trackThemeChange(newIsDark ? 'dark' : 'light');
  };

  // 마운트 전에는 렌더링하지 않음 (hydration mismatch 방지)
  if (!mounted) {
    return (
      <button
        className="fixed top-4 right-4 p-3 rounded-full transition-all duration-300"
        style={{ backgroundColor: 'var(--card-background)', border: '2px solid var(--border-color)' }}
        aria-label="테마 변경"
      >
        <div className="w-5 h-5" />
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 p-3 rounded-full transition-all duration-300 hover:scale-110 z-50"
      style={{ 
        backgroundColor: 'var(--card-background)', 
        border: '2px solid var(--border-color)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}
      aria-label={isDark ? '라이트 모드로 변경' : '다크 모드로 변경'}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-yellow-400" />
      ) : (
        <Moon className="w-5 h-5 text-slate-700" />
      )}
    </button>
  );
}
