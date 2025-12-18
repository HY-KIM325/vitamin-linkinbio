import ThemeToggle from '@/components/ThemeToggle';
import ProfileSection from '@/components/ProfileSection';
import LinkButton from '@/components/LinkButton';
import InquiryButton from '@/components/InquiryButton';
import { links } from '@/lib/data';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* 테마 토글 버튼 */}
      <ThemeToggle />
      
      {/* 메인 컨테이너 */}
      <div className="w-full max-w-md">
        {/* 프로필 섹션 */}
        <ProfileSection />
        
        {/* 링크 버튼들 */}
        <div className="flex flex-col gap-3">
          {links.map((link) => (
            <LinkButton key={link.id} link={link} />
          ))}
        </div>
        
        {/* 문의하기 버튼 */}
        <InquiryButton />
        
        {/* 푸터 */}
        <footer className="mt-8 text-center">
          <p 
            className="text-xs"
            style={{ color: 'var(--text-secondary)' }}
          >
            © {new Date().getFullYear()} 비타민 한의원. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
