// components/ToolShell.tsx (drop-in replacement; adds Swap shortcut Shift+S and Encode(E)/Decode(D) keys)
'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import CopyButton from './CopyButton';
import DownloadButton from './DownloadButton';
import { ToolConfig, Direction } from '@/types/tool';

type Props = {
  config: ToolConfig;
  initialDirection?: Direction;
  sampleInput?: string;
  childrenBeforeResult?: React.ReactNode;
  options?: React.ReactNode;
};

export default function ToolShell({
  config,
  initialDirection = 'decode',
  sampleInput = '',
  childrenBeforeResult,
  options,
}: Props) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [dir, setDir] = useState<Direction>(initialDirection);
  const [error, setError] = useState<string | null>(null);
  const [debounceMs, setDebounceMs] = useState(150);
  const timer = useRef<number | null>(null);

  const canSwap = config.hasDirection !== false;

  useEffect(() => {
    if (!config.transform) return;
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      try {
        setError(null);
        const out = await config.transform!(input, dir);
        setResult(out);
      } catch (e: any) {
        setError(e?.message || 'Error processing input');
        setResult('');
      }
    }, debounceMs);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [input, dir, config]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 's' && e.shiftKey && canSwap) {
        e.preventDefault();
        setDir((d) => (d === 'encode' ? 'decode' : 'encode'));
      } else if (
        canSwap &&
        (e.key.toLowerCase() === 'e' || e.key.toLowerCase() === 'd')
      ) {
        if (e.key.toLowerCase() === 'e') setDir('encode');
        if (e.key.toLowerCase() === 'd') setDir('decode');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [canSwap]);

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between gap-2'>
        <div className='flex items-center gap-2'>
          {canSwap && (
            <div
              className='btn'
              role='group'
              aria-label='Mode'
              title='Shift+S to swap'
            >
              <button
                className={dir === 'encode' ? 'font-semibold' : ''}
                onClick={() => setDir('encode')}
              >
                Encode
              </button>
              <span className='mx-1'>⟷</span>
              <button
                className={dir === 'decode' ? 'font-semibold' : ''}
                onClick={() => setDir('decode')}
              >
                Decode
              </button>
            </div>
          )}
          <button className='btn' onClick={() => setInput(sampleInput)}>
            Sample
          </button>
          <button className='btn' onClick={() => setInput('')}>
            Clear
          </button>
        </div>
        <div className='flex items-center gap-2'>
          <CopyButton getText={() => result} />
          <DownloadButton
            filename={config.id + (canSwap ? '-' + dir : '') + '.txt'}
            getText={() => result}
          />
        </div>
      </div>

      {childrenBeforeResult}

      <div className='grid md:grid-cols-2 gap-4'>
        <div className='space-y-2'>
          <label className='text-sm opacity-80'>Input</label>
          <textarea
            aria-label='Input'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Paste or type here...'
          />
        </div>
        <div className='space-y-2'>
          <div className='flex items-center justify-between'>
            <label className='text-sm opacity-80'>Result</label>
            {error && (
              <span className='text-xs text-red-500' role='alert'>
                {error}
              </span>
            )}
          </div>
          <textarea
            aria-label='Result'
            value={result}
            onChange={(e) => setResult(e.target.value)}
            readOnly
          />
        </div>
      </div>

      {options && <div className='card p-3'>{options}</div>}

      <div className='prose text-sm'>
        <p className='badge'>
          Privacy: All processing happens in your browser.
        </p>
      </div>
    </div>
  );
}
