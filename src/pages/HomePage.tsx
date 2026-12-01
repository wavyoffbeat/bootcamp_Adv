import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { navigate } from '../app/router';
import { ContentColumn, Disclaimer } from '../components/AppLayout';
import { Button } from '../components/Button';
import { Composer } from '../components/Composer';
import { PromptCard } from '../components/PromptCard';
import { PROMPT_POOL, USER_NAME } from '../data/mock';
import grid from '../components/CardGrid.module.css';
import styles from './HomePage.module.css';

const PAGE = 4;

/** Figma `light/AImain`. */
export function HomePage() {
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const pages = Math.ceil(PROMPT_POOL.length / PAGE);
  const prompts = PROMPT_POOL.slice(page * PAGE, page * PAGE + PAGE);

  return (
    <div className={styles.page}>
      <ContentColumn>
        <h1 className={styles.heading}>
          <span className={styles.line1}>
            <span>안녕하세요,</span>
            <span className={styles.highlight}>{USER_NAME}님</span>
          </span>
          <span className={styles.line2}>무엇이 궁금하신가요?</span>
        </h1>

        <p className={styles.subtext}>
          자주 쓰는 질문을 선택하거나
          <br />
          직접 질문을 입력해 보세요
        </p>

        <div className={`${grid.grid} ${styles.cards}`} style={{ ['--gap' as string]: '12px' }}>
          {prompts.map((p) => (
            <PromptCard key={p.lines.join()} lines={p.lines} icon={p.icon} onClick={() => setDraft(p.lines.join(' '))} />
          ))}
        </div>

        <div className={styles.refresh}>
          <Button variant="ghost" size="small" icon={RefreshCw} onClick={() => setPage((p) => (p + 1) % pages)}>
            추천 질문 새로고침
          </Button>
        </div>

        <div className={styles.composer}>
          <Composer value={draft} onChange={setDraft} onSubmit={() => navigate('chat')} />
        </div>

        <div className={styles.disclaimer}>
          <Disclaimer />
        </div>
      </ContentColumn>
    </div>
  );
}
