import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowRight, CirclePlus, FileText, Image, Layers, X } from 'lucide-react';
import { DOMAINS } from '../data/mock';
import { Button } from './Button';
import { Dropdown } from './Dropdown';
import { Icon } from './Icon';
import styles from './Composer.module.css';

export const MAX_LENGTH = 1000;

type ComposerProps = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (text: string, files: File[]) => void;
  disabled?: boolean;
};

/** Figma `Field/Composer` (Default / Disabled). */
export function Composer({ value, onChange, onSubmit, disabled }: ComposerProps) {
  const [domain, setDomain] = useState(DOMAINS[0].value);
  const [files, setFiles] = useState<File[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLInputElement>(null);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const text = value.trim();
    if (disabled || (!text && files.length === 0)) return;
    onSubmit(text, files);
    setFiles([]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  const addFiles = (list: FileList | null) => {
    if (list) setFiles((prev) => [...prev, ...Array.from(list)]);
  };

  return (
    <form
      className={`${styles.composer} ${disabled ? styles.disabled : ''}`}
      onSubmit={submit}
      aria-label="질문 입력"
    >
      <div className={styles.topRow}>
        <label htmlFor="composer-input" className="sr-only">
          질문
        </label>
        <textarea
          id="composer-input"
          className={styles.input}
          placeholder="무엇이든 물어보세요...."
          value={value}
          maxLength={MAX_LENGTH}
          disabled={disabled}
          rows={2}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <Dropdown
          label="검색 도메인"
          appearance="scope"
          icon={Layers}
          options={DOMAINS}
          value={domain}
          onChange={setDomain}
          disabled={disabled}
          align="end"
        />
      </div>

      {files.length > 0 && (
        <ul className={styles.files} aria-label="첨부 파일">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className={styles.file}>
              <Icon as={f.type.startsWith('image/') ? Image : FileText} />
              <span className={styles.fileName}>{f.name}</span>
              <button
                type="button"
                className={styles.removeFile}
                aria-label={`${f.name} 삭제`}
                onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
              >
                <Icon as={X} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.bottomRow}>
        <div className={styles.actions}>
          <Button
            variant="ghost"
            size="small"
            icon={CirclePlus}
            disabled={disabled}
            onClick={() => fileRef.current?.click()}
          >
            파일 첨부
          </Button>
          <Button
            variant="ghost"
            size="small"
            icon={Image}
            disabled={disabled}
            onClick={() => imageRef.current?.click()}
          >
            이미지 첨부
          </Button>
          <input
            ref={fileRef}
            type="file"
            multiple
            hidden
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = '';
            }}
          />
          <input
            ref={imageRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = '';
            }}
          />
        </div>
        <div className={styles.send}>
          <span className={styles.counter} aria-live="polite">
            {value.length}/{MAX_LENGTH}
          </span>
          <Button htmlType="submit" icon={ArrowRight} label="보내기" disabled={disabled} />
        </div>
      </div>
    </form>
  );
}
