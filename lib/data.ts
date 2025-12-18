export interface LinkItem {
  id: string;
  name: string;
  url: string;
  iconName: 'MessageCircle' | 'Home' | 'FileText' | 'Instagram' | 'AtSign' | 'Naver';
}

export const links: LinkItem[] = [
  {
    id: 'kakao',
    name: '카카오톡 상담하기',
    url: 'http://pf.kakao.com/_ndWIT/chat',
    iconName: 'MessageCircle',
  },
  {
    id: 'homepage',
    name: '홈페이지 방문하기',
    url: 'https://vita-hani.com',
    iconName: 'Home',
  },
  {
    id: 'naver',
    name: '네이버 플레이스',
    url: 'https://naver.me/FUhCH8C2',
    iconName: 'Naver',
  },
  {
    id: 'blog',
    name: '블로그 보기',
    url: 'https://blog.naver.com/vitaminhani1',
    iconName: 'FileText',
  },
  {
    id: 'instagram',
    name: '인스타그램',
    url: 'https://www.instagram.com/_vitamin_clinic_',
    iconName: 'Instagram',
  },
  {
    id: 'threads',
    name: '스레드',
    url: 'https://www.threads.com/@_vitamin_clinic_',
    iconName: 'AtSign',
  },
];

export const clinicInfo = {
  name: '비타민 한의원',
  description: '과학적인 진단과 1:1 맞춤 설계를 통해 건강하게 감량하고, 필요에 따라 통증과 소화 기능까지 함께 회복하는 지속 가능한 한의원',
  logo: '/logo.png',
};
