'use client';

import { useState, useEffect, useRef } from 'react';
import { X, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { trackInquirySubmit } from '@/lib/analytics';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  // 모달 열릴 때 첫 번째 입력 필드에 포커스
  useEffect(() => {
    if (isOpen && firstInputRef.current) {
      setTimeout(() => firstInputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // ESC 키로 모달 닫기
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // 전화번호 포맷팅 (자동 하이픈)
  const formatPhone = (value: string) => {
    const numbers = value.replace(/[^0-9]/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhone(e.target.value));
  };

  const validateForm = () => {
    if (!name || name.length < 2) {
      setErrorMessage('이름을 2자 이상 입력해주세요.');
      return false;
    }
    const phoneNumbers = phone.replace(/-/g, '');
    if (!phoneNumbers || phoneNumbers.length < 10 || phoneNumbers.length > 11) {
      setErrorMessage('올바른 전화번호를 입력해주세요.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!validateForm()) {
      setStatus('error');
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone: phone.replace(/-/g, '') }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || '문의 접수에 실패했습니다.');
      }

      setStatus('success');
      trackInquirySubmit();
      
      // 3초 후 모달 닫기 및 상태 초기화
      setTimeout(() => {
        onClose();
        setName('');
        setPhone('');
        setStatus('idle');
      }, 3000);
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : '문의 접수에 실패했습니다.');
    }
  };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setName('');
      setPhone('');
      setStatus('idle');
      setErrorMessage('');
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      {/* 배경 오버레이 */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      
      {/* 모달 */}
      <div
        ref={modalRef}
        className="relative w-full max-w-sm rounded-2xl p-6 shadow-xl animate-in fade-in zoom-in-95 duration-200"
        style={{ backgroundColor: 'var(--card-background)' }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <h2 
            id="modal-title"
            className="text-xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            문의하기
          </h2>
          <button
            onClick={resetAndClose}
            className="p-2 rounded-full transition-colors"
            style={{ color: 'var(--text-secondary)' }}
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {status === 'success' ? (
          /* 성공 메시지 */
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{ color: '#22C55E' }} />
            <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
              문의가 정상적으로 접수되었습니다.
            </p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              빠른 시일 내에 연락드리겠습니다.<br />감사합니다.
            </p>
          </div>
        ) : (
          /* 입력 폼 */
          <form onSubmit={handleSubmit}>
            {/* 이름 입력 */}
            <div className="mb-4">
              <label 
                htmlFor="name"
                className="block text-sm font-medium mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                이름 <span style={{ color: 'var(--brand)' }}>*</span>
              </label>
              <input
                ref={firstInputRef}
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                className="w-full px-4 py-3 rounded-xl transition-all duration-200 focus:ring-2"
                style={{
                  backgroundColor: 'var(--background)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                }}
                disabled={status === 'loading'}
              />
            </div>

            {/* 전화번호 입력 */}
            <div className="mb-6">
              <label 
                htmlFor="phone"
                className="block text-sm font-medium mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                전화번호 <span style={{ color: 'var(--brand)' }}>*</span>
              </label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="010-0000-0000"
                className="w-full px-4 py-3 rounded-xl transition-all duration-200 focus:ring-2"
                style={{
                  backgroundColor: 'var(--background)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                }}
                disabled={status === 'loading'}
              />
            </div>

            {/* 에러 메시지 */}
            {status === 'error' && errorMessage && (
              <div 
                className="flex items-center gap-2 mb-4 p-3 rounded-lg text-sm"
                style={{ backgroundColor: '#FEF2F2', color: '#DC2626' }}
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* 제출 버튼 */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-4 rounded-xl font-medium text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
              style={{ backgroundColor: 'var(--brand)' }}
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>접수 중...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>문의 접수하기</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
