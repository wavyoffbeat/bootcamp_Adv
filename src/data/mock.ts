import { Activity, FileText, ShieldCheck, TrendingUp, type LucideIcon } from 'lucide-react';
import type { Option } from '../components/Dropdown';

/* ---------- Shared options ---------- */

export const DOMAINS: Option[] = [
  { value: 'all', label: '전체 도메인' },
  { value: 'equipment', label: '설비 데이터' },
  { value: 'material', label: '자재 데이터' },
];

export const GRAPH_TYPES: Option[] = [
  { value: 'all', label: '전체 유형' },
  { value: 'line', label: '선 그래프' },
  { value: 'bar', label: '막대 그래프' },
];

export const SORTS: Option[] = [
  { value: 'latest', label: '최신순' },
  { value: 'oldest', label: '오래된순' },
  { value: 'name', label: '이름순' },
];

/* ---------- Home ---------- */

export const USER_NAME = '이승연';

export type Prompt = { lines: [string, string]; icon: LucideIcon };

export const PROMPT_POOL: Prompt[] = [
  { lines: ['설비 이상 징후 원인과', '조치 이력 찾아줘'], icon: Activity },
  { lines: ['이번 주 현장 작업일지', '요약해줘'], icon: FileText },
  { lines: ['자재 입출고 데이터에서', '이상 패턴 분석해줘'], icon: TrendingUp },
  { lines: ['안전 점검 체크리스트', '초안 작성해줘'], icon: ShieldCheck },
  { lines: ['라인별 불량률 추이를', '그래프로 보여줘'], icon: TrendingUp },
  { lines: ['지난달 에너지 사용량', '보고서 만들어줘'], icon: FileText },
  { lines: ['정비 일정이 밀린', '설비 목록 알려줘'], icon: Activity },
  { lines: ['협력사 안전교육 이수', '현황 정리해줘'], icon: ShieldCheck },
];

/* ---------- Chat (credit report) ---------- */

export const MONTHS = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월'];

/** Monthly credit usage (sum 48,320 · avg 4,393) — matches Figma bar heights. */
export const MONTHLY_USAGE = [3200, 3450, 3900, 3700, 4200, 4650, 4400, 5100, 5300, 4950, 5470];

export const USAGE_CATEGORIES = [
  { key: 'ai', label: 'AI 분석', share: 42 },
  { key: 'docs', label: '문서 검색', share: 27 },
  { key: 'report', label: '보고서 생성', share: 19 },
  { key: 'etc', label: '기타', share: 12 },
] as const;

/** Per-month category split (credits) — derived from Figma stacked segments. */
export const MONTHLY_BY_CATEGORY: [number, number, number, number][] = [
  [1092, 900, 580, 388],
  [1217, 958, 623, 413],
  [1422, 1071, 704, 463],
  [1383, 995, 658, 425],
  [1620, 1116, 746, 478],
  [1847, 1219, 824, 521],
  [1788, 1128, 767, 477],
  [2133, 1292, 889, 547],
  [2272, 1318, 915, 555],
  [2168, 1202, 841, 499],
  [2456, 1308, 925, 542],
];

/* ---------- Search ---------- */

export type Graph = {
  id: string;
  title: string;
  date: string; // ISO
  type: 'line' | 'bar';
  domain: 'equipment' | 'material';
  icon: LucideIcon;
};

export const POPULAR_KEYWORDS: { label: string; trending?: boolean }[] = [
  { label: '설비 가동률', trending: true },
  { label: '작업일지 요약', trending: true },
  { label: '자재 입출고', trending: true },
  { label: '안전 점검' },
  { label: '불량률 추이' },
  { label: '에너지 사용량' },
  { label: '라인별 생산량' },
];

export const GRAPHS: Graph[] = [
  { id: 'g1', title: '설비별 월간 가동률 추이', date: '2026-11-28', type: 'line', domain: 'equipment', icon: TrendingUp },
  { id: 'g2', title: '라인별 불량률 비교', date: '2026-11-27', type: 'bar', domain: 'equipment', icon: Activity },
  { id: 'g3', title: '1호기 주간 가동률', date: '2026-11-26', type: 'line', domain: 'equipment', icon: TrendingUp },
  { id: 'g4', title: '자재 입출고 현황', date: '2026-11-25', type: 'bar', domain: 'material', icon: FileText },
  { id: 'g5', title: '라인별 가동률 비교', date: '2026-11-24', type: 'line', domain: 'equipment', icon: Activity },
  { id: 'g6', title: '안전 점검 이행률', date: '2026-11-22', type: 'line', domain: 'equipment', icon: ShieldCheck },
  { id: 'g7', title: '가동률 vs 불량률', date: '2026-11-21', type: 'line', domain: 'equipment', icon: Activity },
  { id: 'g8', title: '야간 가동률 변화', date: '2026-11-18', type: 'line', domain: 'equipment', icon: TrendingUp },
  { id: 'g9', title: '정비 후 가동률 회복', date: '2026-11-15', type: 'line', domain: 'equipment', icon: FileText },
  { id: 'g10', title: '분기별 가동률 요약', date: '2026-11-10', type: 'line', domain: 'equipment', icon: ShieldCheck },
  { id: 'g11', title: '설비 가동률 목표 대비', date: '2026-11-03', type: 'line', domain: 'equipment', icon: TrendingUp },
  { id: 'g12', title: '월간 가동률 리포트', date: '2026-10-30', type: 'bar', domain: 'equipment', icon: FileText },
  { id: 'g13', title: '자재 재고 회전율', date: '2026-10-28', type: 'bar', domain: 'material', icon: TrendingUp },
  // one graph per popular keyword so every chip returns a result
  { id: 'g14', title: '주간 작업일지 요약 통계', date: '2026-10-25', type: 'bar', domain: 'equipment', icon: FileText },
  { id: 'g15', title: '라인별 불량률 추이', date: '2026-10-21', type: 'line', domain: 'equipment', icon: TrendingUp },
  { id: 'g16', title: '설비 에너지 사용량', date: '2026-10-17', type: 'bar', domain: 'equipment', icon: Activity },
  { id: 'g17', title: '라인별 생산량 비교', date: '2026-10-12', type: 'bar', domain: 'equipment', icon: TrendingUp },
];

export function formatGraphMeta(g: Graph) {
  const d = new Date(g.date);
  return `${d.getMonth() + 1}월 ${d.getDate()}일 · ${g.type === 'line' ? '선 그래프' : '막대 그래프'}`;
}

/** Keywords that simulate an engine failure in the mock search. */
export const MOCK_ERROR_KEYWORDS = ['오류', 'error'];
