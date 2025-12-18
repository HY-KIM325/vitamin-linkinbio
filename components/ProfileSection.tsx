import Image from 'next/image';
import { clinicInfo } from '@/lib/data';

export default function ProfileSection() {
  return (
    <div className="flex flex-col items-center text-center mb-8">
      {/* 로고 이미지 */}
      <div className="w-24 h-24 mb-4 relative">
        <Image
          src={clinicInfo.logo}
          alt="비타민 한의원 로고"
          width={96}
          height={96}
          className="rounded-full object-contain"
          priority
        />
      </div>
      
      {/* 한의원 이름 */}
      <h1 
        className="text-2xl font-bold mb-3"
        style={{ color: 'var(--text-primary)' }}
      >
        {clinicInfo.name}
      </h1>
      
      {/* 소개 문구 */}
      <p 
        className="text-sm leading-relaxed max-w-xs"
        style={{ color: 'var(--text-secondary)' }}
      >
        {clinicInfo.description}
      </p>
    </div>
  );
}
