// Google Analytics 4 이벤트 전송 함수

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const trackLinkClick = (linkName: string, linkUrl: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'link_click', {
      link_name: linkName,
      link_url: linkUrl,
    });
  }
};

export const trackInquirySubmit = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'inquiry_submit', {
      form_name: '문의하기',
    });
  }
};

export const trackThemeChange = (theme: 'light' | 'dark') => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'theme_change', {
      theme: theme,
    });
  }
};
