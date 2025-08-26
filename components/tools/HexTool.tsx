// components/tools/HexTool.tsx  (NEW FILE)
'use client';
import ToolShell from '@/components/ToolShell';
import { ToolConfig, Direction } from '@/types/tool';
import { useState } from 'react';
import { textToHex, hexToText } from '@/lib/codec';

export default function HexTool() {
  const [uppercase, setUppercase] = useState(true);
  const [group, setGroup] = useState(2);
  const [prefix, setPrefix] = useState(false);

  const config: ToolConfig = {
    id: 'hex',
    title: 'Hex ⇄ Text',
    description: 'UTF-8 aware hex encoder/decoder.',
    hasDirection: true,
    transform: (input: string, dir: Direction) => {
      if (!input) return '';
      if (dir === 'encode') return textToHex(input, uppercase, group, prefix);
      return hexToText(input);
    },
  };

  return (
    <>
      <h1 className='text-2xl font-bold'>Hex ⇄ Text</h1>
      <p className='opacity-80'>
        Convert between UTF-8 text and hexadecimal bytes.
      </p>
      <ToolShell
        config={config}
        initialDirection='encode'
        sampleInput={'Hello, विश्व!'}
        options={
          <div className='flex items-center gap-4 text-sm'>
            <label className='inline-flex items-center gap-2'>
              <input
                type='checkbox'
                checked={uppercase}
                onChange={(e) => setUppercase(e.target.checked)}
              />
              Uppercase
            </label>
            <label className='inline-flex items-center gap-2'>
              <span>Group</span>
              <select
                value={group}
                onChange={(e) => setGroup(parseInt(e.target.value))}
                className='btn'
              >
                <option value={0}>None</option>
                <option value={2}>Byte (2)</option>
                <option value={4}>Word (4)</option>
                <option value={8}>Double (8)</option>
              </select>
            </label>
            <label className='inline-flex items-center gap-2'>
              <input
                type='checkbox'
                checked={prefix}
                onChange={(e) => setPrefix(e.target.checked)}
              />
              0x prefix
            </label>
          </div>
        }
      />
    </>
  );
}
