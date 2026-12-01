import { useState, type ReactNode } from 'react';
import { FileText } from 'lucide-react';
import { ContentColumn, Disclaimer } from '../components/AppLayout';
import { Button } from '../components/Button';
import { ChartSuggestionCard } from '../components/ChartSuggestionCard';
import { Composer } from '../components/Composer';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { BarChart } from '../components/charts/BarChart';
import { DonutChart } from '../components/charts/DonutChart';
import { LineChart } from '../components/charts/LineChart';
import { StackedBarChart } from '../components/charts/StackedBarChart';
import { MONTHLY_BY_CATEGORY, MONTHLY_USAGE, MONTHS, USAGE_CATEGORIES } from '../data/mock';
import styles from './ChatPage.module.css';

const total = MONTHLY_USAGE.reduce((a, b) => a + b, 0);
const average = Math.round(total / MONTHLY_USAGE.length);
const prev = MONTHLY_USAGE[MONTHLY_USAGE.length - 2];
const curr = MONTHLY_USAGE[MONTHLY_USAGE.length - 1];
const change = `${curr >= prev ? '+' : ''}${(((curr - prev) / prev) * 100).toFixed(1)}%`;

type Suggestion = { id: string; title: string; short: string; description: string; chart: ReactNode; recommended?: boolean };

const SUGGESTIONS: Suggestion[] = [
  {
    id: 'bar',
    title: '막대 그래프',
    short: '막대 그래프',
    recommended: true,
    description: '월별 사용량을 나란히 비교해 가장 많이 쓴 달을 한눈에 보여줘요.',
    chart: <BarChart labels={MONTHS} values={MONTHLY_USAGE} />,
  },
  {
    id: 'line',
    title: '꺾은선 그래프',
    short: '꺾은선 그래프',
    description: '사용량이 꾸준히 늘고 있는 추세와 전월 대비 증감률을 강조해요.',
    chart: <LineChart labels={MONTHS} values={MONTHLY_USAGE} changeLabel={change} />,
  },
  {
    id: 'donut',
    title: '도넛(파이) 차트',
    short: '도넛 차트',
    description: `전체 ${total.toLocaleString()} 크레딧이 어떤 기능에 쓰였는지 비중을 보여줘요.`,
    chart: (
      <DonutChart
        slices={USAGE_CATEGORIES.map((c) => ({ label: c.label, share: c.share }))}
        total={total}
        caption="총 크레딧"
      />
    ),
  },
  {
    id: 'stacked',
    title: '누적 막대 그래프',
    short: '누적 막대 그래프',
    description: '월별 총 사용량과 기능별 구성 변화를 함께 비교해요.',
    chart: (
      <StackedBarChart
        labels={MONTHS}
        series={MONTHLY_BY_CATEGORY}
        seriesLabels={['AI 분석', '문서 검색', '보고서', '기타']}
      />
    ),
  },
];

function Stat({ label, value, unit, accent }: { label: string; value: string; unit: string; accent?: boolean }) {
  return (
    <div className={styles.stat}>
      <p className={styles.statLabel}>{label}</p>
      <p className={styles.statValueRow}>
        <span className={`${styles.statValue} ${accent ? styles.accent : ''}`}>{value}</span>
        <span className={styles.statUnit}>{unit}</span>
      </p>
    </div>
  );
}

/** Figma `light/AIchat-CreditReport`. */
export function ChatPage() {
  const [selected, setSelected] = useState('bar');
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState<string[]>([]);
  const current = SUGGESTIONS.find((s) => s.id === selected)!;

  return (
    <div className={styles.page}>
      <ContentColumn>
        <header className={styles.header}>
          <h1 className={styles.title}>월별 크레딧 사용량 보고서</h1>
          <p className={styles.meta}>새 대화 · 2026년 12월 1일</p>
        </header>

        <div className={styles.thread} aria-live="polite">
          {/* User message */}
          <article className={styles.user} aria-label="내 메시지">
            <div className={styles.attachment}>
              <Icon as={FileText} />
              <div>
                <p className={styles.attachmentName}>credit_usage_2026.xlsx</p>
                <p className={styles.attachmentMeta}>스프레드시트 · 1월~11월 · 24KB</p>
              </div>
            </div>
            <p className={styles.bubble}>
              첨부한 2026년 월별 크레딧 사용량 데이터로 보고서를 만들어줘.
              <br />
              어떤 그래프로 보여주면 좋을지 3~4가지 정도 제안해줘.
            </p>
          </article>

          {/* AI message */}
          <article className={styles.ai} aria-label="분석 어시스턴트 응답">
            <div className={styles.sender}>
              <Logo size={28} />
              <span className={styles.senderName}>분석 어시스턴트</span>
            </div>

            <p className={styles.answer}>
              1월~11월 크레딧 사용량 데이터를 분석했어요. 11개월 동안 총 {total.toLocaleString()} 크레딧을 사용했고,
              11월에 {curr.toLocaleString()} 크레딧으로 가장 많이 사용했어요.
              <br />
              보고서에 넣기 좋은 그래프 4가지를 제안드려요. 원하는 형태를 선택하면 보고서 초안을 바로 만들어 드릴게요.
            </p>

            <div className={styles.summary}>
              <Stat label="총 사용량" value={total.toLocaleString()} unit="크레딧" />
              <Stat label="월평균 사용량" value={average.toLocaleString()} unit="크레딧" />
              <Stat
                label="전월 대비 (11월)"
                value={change}
                unit={`${prev.toLocaleString()} → ${curr.toLocaleString()}`}
                accent
              />
            </div>

            <div className={styles.sectionTitle}>
              <h2 className={styles.sectionHeading} id="chart-suggestions">
                추천 그래프 4가지
              </h2>
              <span className={styles.sectionHint}>카드를 선택해 보고서에 넣을 그래프를 고르세요</span>
            </div>

            <div className={styles.suggestions} role="radiogroup" aria-labelledby="chart-suggestions">
              {SUGGESTIONS.map((s) => (
                <ChartSuggestionCard
                  key={s.id}
                  title={s.title}
                  description={s.description}
                  chart={s.chart}
                  recommended={s.recommended}
                  selected={selected === s.id}
                  onSelect={() => setSelected(s.id)}
                />
              ))}
            </div>

            <div className={styles.quickActions}>
              <Button size="small" onClick={() => setSent((m) => [...m, `${current.short}로 보고서 만들기`])}>
                {current.short}로 보고서 만들기
              </Button>
              <Button variant="outlined" size="small" onClick={() => setSent((m) => [...m, '4가지 모두 포함하기'])}>
                4가지 모두 포함하기
              </Button>
              <Button variant="outlined" size="small" onClick={() => setSent((m) => [...m, 'PDF로 내보내기'])}>
                PDF로 내보내기
              </Button>
            </div>
          </article>

          {sent.map((text, i) => (
            <article key={i} className={styles.user} aria-label="내 메시지">
              <p className={styles.bubble}>{text}</p>
            </article>
          ))}
        </div>

        <div className={styles.composer}>
          <Composer
            value={draft}
            onChange={setDraft}
            onSubmit={(text) => {
              if (text) setSent((m) => [...m, text]);
              setDraft('');
            }}
          />
        </div>
        <div className={styles.disclaimer}>
          <Disclaimer />
        </div>
      </ContentColumn>
    </div>
  );
}
