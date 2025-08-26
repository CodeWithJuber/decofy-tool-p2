// components/tools/Base64Tool.tsx  (NEW FILE)
'use client';
import ToolShell from '@/components/ToolShell';
import { ToolConfig, Direction } from '@/types/tool';
import { useState } from 'react';
import { encodeBase64Utf8, decodeBase64Utf8, fileToBase64 } from '@/lib/base64';

export default function Base64Tool() {
  const [urlSafe, setUrlSafe] = useState(false);
  const [wrap, setWrap] = useState(false);
  const [fileInfo, setFileInfo] = useState<{
    name: string;
    size: number;
    type: string;
  } | null>(null);
  const [fileOutput, setFileOutput] = useState<string>('');

  const config: ToolConfig = {
    id: 'base64',
    title: 'Base64 Encoder / Decoder',
    description: 'Text & files to Base64 and back (UTF-8 aware).',
    hasDirection: true,
    transform: (input: string, dir: Direction) => {
      if (!input) return '';
      if (dir === 'encode') return encodeBase64Utf8(input, urlSafe, wrap);
      return decodeBase64Utf8(input, urlSafe);
    },
  };

  return (
    <>
      <h1 className='text-2xl font-bold'>Base64 Encoder / Decoder</h1>
      <p className='opacity-80'>
        Encode/decode UTF-8 text. Choose URL-safe and line-wrapping options.
        Files are handled below.
      </p>

      <ToolShell
        config={config}
        initialDirection='decode'
        sampleInput={'SGVsbG8sIFdvcmxkIPCfkYs='}
        options={
          <div className='flex items-center gap-4 text-sm'>
            <label className='inline-flex items-center gap-2'>
              <input
                type='checkbox'
                checked={urlSafe}
                onChange={(e) => setUrlSafe(e.target.checked)}
              />
              URL-safe ( - and _ )
            </label>
            <label className='inline-flex items-center gap-2'>
              <input
                type='checkbox'
                checked={wrap}
                onChange={(e) => setWrap(e.target.checked)}
              />
              Wrap at 76 chars
            </label>
          </div>
        }
      />

      <div className='card p-4 space-y-3'>
        <h2 className='font-semibold'>File → Base64</h2>
        <input
          type='file'
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            setFileInfo({
              name: f.name,
              size: f.size,
              type: f.type || 'application/octet-stream',
            });
            const { dataUrl } = await fileToBase64(f, urlSafe);
            setFileOutput(dataUrl);
          }}
        />
        {fileInfo && (
          <p className='text-sm opacity-80'>
            Name: <b>{fileInfo.name}</b> • Size:{' '}
            {(fileInfo.size / 1024).toFixed(1)} KB • MIME: {fileInfo.type}
          </p>
        )}
        <textarea
          value={fileOutput}
          onChange={() => {}}
          readOnly
          placeholder='data:<mime>;base64,...'
        />
      </div>
    </>
  );
}
