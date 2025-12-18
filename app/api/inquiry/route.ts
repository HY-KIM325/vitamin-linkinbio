import { NextResponse } from 'next/server';
import { Client } from '@notionhq/client';

// Notion 클라이언트 초기화
const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const databaseId = process.env.NOTION_DATABASE_ID;

export async function POST(request: Request) {
  try {
    const { name, phone } = await request.json();

    // 유효성 검사
    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: '이름을 2자 이상 입력해주세요.' },
        { status: 400 }
      );
    }

    const phoneRegex = /^[0-9]{10,11}$/;
    if (!phone || !phoneRegex.test(phone.replace(/-/g, ''))) {
      return NextResponse.json(
        { error: '올바른 전화번호를 입력해주세요.' },
        { status: 400 }
      );
    }

    // 환경 변수 확인
    if (!process.env.NOTION_API_KEY || !databaseId) {
      console.error('Notion API 설정이 완료되지 않았습니다.');
      // 개발 환경에서는 성공으로 처리 (테스트용)
      if (process.env.NODE_ENV === 'development') {
        console.log('개발 모드: 문의 접수 시뮬레이션', { name, phone });
        return NextResponse.json({ success: true, message: '개발 모드 - 시뮬레이션 성공' });
      }
      return NextResponse.json(
        { error: '서버 설정 오류가 발생했습니다.' },
        { status: 500 }
      );
    }

    // 전화번호 포맷팅 (하이픈 추가)
    const formattedPhone = phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');

    // Notion 데이터베이스에 새 페이지 생성
    await notion.pages.create({
      parent: { database_id: databaseId },
      properties: {
        '이름': {
          title: [
            {
              text: {
                content: name,
              },
            },
          ],
        },
        '전화번호': {
          phone_number: formattedPhone,
        },
        '상태': {
          select: {
            name: '신규',
          },
        },
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('문의 접수 오류:', error);
    return NextResponse.json(
      { error: '문의 접수에 실패했습니다. 잠시 후 다시 시도해주세요.' },
      { status: 500 }
    );
  }
}
