import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Activity, ChevronDown, Layers, RefreshCw, Search, TrendingUp } from 'lucide-react';
import { useApp } from '../app/AppContext';
import { ContentColumn } from '../components/AppLayout';
import { Button } from '../components/Button';
import { Dropdown } from '../components/Dropdown';
import { Icon } from '../components/Icon';
import { PromptCard } from '../components/PromptCard';
import { StateMessage } from '../components/StateMessage';
import {
  DOMAINS,
  GRAPHS,
  GRAPH_TYPES,
  MOCK_ERROR_KEYWORDS,
  POPULAR_KEYWORDS,
  SORTS,
  formatGraphMeta,
  type Graph,
} from '../data/mock';
import grid from '../components/CardGrid.module.css';
import styles from './SearchPage.module.css';

type Status = 'idle' | 'loading' | 'results' | 'empty' | 'error';

const PAGE_SIZE = 8;
/** "최근에 만든 그래프" order shown in Figma Search-01. */
const RECENT_IDS = ['g1', 'g2', 'g4', 'g6'];
const MOCK_LATENCY = 700;

/** Every whitespace-separated token must appear in the title (AND match). */
function runMockSearch(query: string, domain: string, type: string): Graph[] {
  const tokens = query.split(/\s+/).filter(Boolean);
  return GRAPHS.filter(
    (g) =>
      tokens.every((t) => g.title.includes(t)) &&
      (domain === 'all' || g.domain === domain) &&
      (type === 'all' || g.type === type),
  );
}

function sortGraphs(list: Graph[], sort: string) {
  const copy = [...list];
  if (sort === 'name') return copy.sort((a, b) => a.title.localeCompare(b.title, 'ko'));
  copy.sort((a, b) => a.date.localeCompare(b.date));
  return sort === 'oldest' ? copy : copy.reverse();
}

/** Figma `light/Search-01 … 07`. */
export function SearchPage() {
  const { setEngineConnected } = useApp();
  const [input, setInput] = useState('');
  const [domain, setDomain] = useState('all');
  const [type, setType] = useState('all');
  const [sort, setSort] = useState('latest');
  const [status, setStatus] = useState<Status>('idle');
  const [submitted, setSubmitted] = useState('');
  const [results, setResults] = useState<Graph[]>([]);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [showAllRecent, setShowAllRecent] = useState(false);
  const timer = useRef<number>();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const search = (query: string, d = domain, t = type) => {
    const q = query.trim();
    window.clearTimeout(timer.current);
    if (!q) {
      setStatus('idle');
      return;
    }
    setSubmitted(q);
    setStatus('loading');
    timer.current = window.setTimeout(() => {
      if (MOCK_ERROR_KEYWORDS.some((k) => q.toLowerCase().includes(k))) {
        setEngineConnected(false);
        setStatus('error');
        return;
      }
      setEngineConnected(true);
      const found = runMockSearch(q, d, t);
      setResults(found);
      setVisible(PAGE_SIZE);
      setStatus(found.length ? 'results' : 'empty');
    }, MOCK_LATENCY);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    search(input);
  };

  const searchKeyword = (k: string) => {
    setInput(k);
    search(k);
  };

  const resetFilters = () => {
    setDomain('all');
    setType('all');
    search(submitted, 'all', 'all');
  };

  const goHome = () => {
    window.clearTimeout(timer.current);
    setInput('');
    setSubmitted('');
    setStatus('idle');
    setEngineConnected(true);
    inputRef.current?.focus();
  };

  const sorted = useMemo(() => sortGraphs(results, sort), [results, sort]);
  const recent = useMemo(() => {
    const pinned = RECENT_IDS.map((id) => GRAPHS.find((g) => g.id === id)!);
    const rest = sortGraphs(GRAPHS, 'latest').filter((g) => !RECENT_IDS.includes(g.id));
    return [...pinned, ...rest].slice(0, showAllRecent ? 8 : 4);
  }, [showAllRecent]);
  const loading = status === 'loading';

  return (
    <div className={styles.page}>
      <ContentColumn className={styles.content}>
        <header className={styles.heading}>
          <h1 className={styles.title}>무엇을 찾고 계신가요?</h1>
          <p className={styles.subtitle}>키워드로 지금까지 만든 그래프와 데이터를 찾아보세요</p>
        </header>

        <form className={styles.searchBar} role="search" onSubmit={onSubmit}>
          <div className={styles.inputWrap}>
            <Icon as={Search} className={styles.searchIcon} />
            <label htmlFor="search-input" className="sr-only">
              검색어
            </label>
            <input
              ref={inputRef}
              id="search-input"
              type="search"
              className={styles.input}
              placeholder="검색어를 입력하세요"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className={styles.filters}>
            <Dropdown
              label="도메인"
              icon={Layers}
              options={DOMAINS}
              value={domain}
              onChange={setDomain}
              placeholderValue="all"
            />
            <Dropdown
              label="그래프 유형"
              icon={TrendingUp}
              options={GRAPH_TYPES}
              value={type}
              onChange={setType}
              placeholderValue="all"
            />
            {/* Figma Search-06/07: disabled while loading and while the engine is disconnected */}
            <Button htmlType="submit" icon={loading ? RefreshCw : Search} disabled={loading || status === 'error'}>
              {loading ? '검색 중' : '검색'}
            </Button>
          </div>
        </form>

        {status === 'idle' && (
          <>
            <KeywordSection title="인기 키워드" onPick={searchKeyword} />
            <section className={styles.section} aria-labelledby="recent-title">
              <div className={styles.sectionHeader}>
                <h2 id="recent-title" className={styles.sectionTitle}>
                  최근에 만든 그래프
                </h2>
                <Button
                  variant="ghost"
                  size="small"
                  trailingIcon={ChevronDown}
                  aria-expanded={showAllRecent}
                  onClick={() => setShowAllRecent((v) => !v)}
                  className={showAllRecent ? styles.flipIcon : undefined}
                >
                  {showAllRecent ? '접기' : '전체 보기'}
                </Button>
              </div>
              <GraphGrid graphs={recent} />
            </section>
          </>
        )}

        {(status === 'loading' || status === 'results') && (
          <section className={styles.section} aria-labelledby="result-title" aria-busy={loading}>
            <div className={styles.sectionHeader}>
              <h2 id="result-title" className={styles.resultCount} data-loading={loading} aria-live="polite">
                {loading ? `'${submitted}' 검색 중…` : `'${submitted}' 검색 결과 ${results.length}건`}
              </h2>
              <Dropdown
                label="정렬"
                size="small"
                options={SORTS}
                value={sort}
                onChange={setSort}
                disabled={loading}
                align="end"
              />
            </div>
            {loading ? (
              <div className={grid.grid}>
                {Array.from({ length: PAGE_SIZE }, (_, i) => (
                  <PromptCard key={i} lines={['그래프를', '불러오는 중']} icon={TrendingUp} loading />
                ))}
              </div>
            ) : (
              <>
                <GraphGrid graphs={sorted.slice(0, visible)} />
                {visible < sorted.length && (
                  <div>
                    <Button
                      variant="outlined"
                      size="small"
                      trailingIcon={ChevronDown}
                      onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    >
                      결과 더 보기
                    </Button>
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {status === 'empty' && (
          <>
            <StateMessage
              icon={Search}
              title={`'${submitted}'에 대한 검색 결과가 없어요`}
              description={['검색어의 철자를 확인하거나', '카테고리와 필터를 바꿔 다시 검색해 보세요']}
              actions={
                <Button variant="outlined" size="small" icon={RefreshCw} onClick={resetFilters}>
                  필터 초기화
                </Button>
              }
            />
            <KeywordSection title="이런 키워드로 검색해 보세요" onPick={searchKeyword} />
          </>
        )}

        {status === 'error' && (
          <StateMessage
            role="alert"
            icon={Activity}
            title="검색 결과를 불러오지 못했어요"
            description={['분석 엔진과의 연결이 끊어졌어요', '잠시 후 다시 시도해 주세요']}
            actions={
              <>
                <Button size="small" icon={RefreshCw} onClick={() => search(submitted)}>
                  다시 시도
                </Button>
                <Button variant="ghost" size="small" onClick={goHome}>
                  검색 홈으로
                </Button>
              </>
            }
          />
        )}
      </ContentColumn>
    </div>
  );
}

function KeywordSection({ title, onPick }: { title: string; onPick: (k: string) => void }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <ul className={styles.chips}>
        {POPULAR_KEYWORDS.map((k) => (
          <li key={k.label}>
            <Button
              variant="outlined"
              size="small"
              icon={k.trending ? TrendingUp : undefined}
              onClick={() => onPick(k.label)}
            >
              {k.label}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function GraphGrid({ graphs }: { graphs: Graph[] }) {
  return (
    <div className={grid.grid}>
      {graphs.map((g) => (
        <PromptCard key={g.id} lines={[g.title, formatGraphMeta(g)]} icon={g.icon} />
      ))}
    </div>
  );
}
