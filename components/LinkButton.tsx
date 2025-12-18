'use client';

import { MessageCircle, Home, FileText, Instagram, AtSign } from 'lucide-react';
import NaverIcon from './NaverIcon';
import { LinkItem } from '@/lib/data';
import { trackLinkClick } from '@/lib/analytics';

const iconMap = {
  MessageCircle,
  Home,
  FileText,
  Instagram,
  AtSign,
  Naver: NaverIcon,
};

interface LinkButtonProps {
  link: LinkItem;
}

export default function LinkButton({ link }: LinkButtonProps) {
  const Icon = iconMap[link.iconName];

  const handleClick = () => {
    trackLinkClick(link.name, link.url);
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
      style={{
        backgroundColor: 'var(--card-background)',
        border: '2px solid var(--border-color)',
        color: 'var(--text-primary)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--button-hover)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--card-background)';
      }}
    >
      <span className="flex-shrink-0" style={{ color: 'var(--brand)' }}>
        <Icon className="w-5 h-5" />
      </span>
      <span className="font-medium">{link.name}</span>
    </a>
  );
}
