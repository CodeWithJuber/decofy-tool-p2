// components/tools/BinaryTool.tsx  (NEW FILE)
'use client';
import ToolShell from '@/components/ToolShell';
import { ToolConfig, Direction } from '@/types/tool';
import { useState } from 'react';
import { textToBinary, binaryToText } from '@/lib/codec';

export default function BinaryTool() {
  const [groupBits, setGroupBits] = useState(8);

  const config: ToolConfig = {
    id: 'binary',
    title: 'Binary ⇄ Text',
    description: 'UTF-8 aware binary encoder/decoder (8-bit groups).',
    hasDirection: true,
    transform: (input: string, dir: Direction) => {
      if (!input) return '';
      if (dir === 'encode') return textToBinary(input, groupBits);
      return binaryToText(input);
    },
  };

  return (
    <>
      <h1 className='text-2xl font-bold'>Binary ⇄ Text</h1>
      <p className='opacity-80'>
        Encode text to bits or decode 8-bit binary back to text.
      </p>
      <ToolShell
        config={config}
        initialDirection='encode'
        sampleInput={'Hello!'}
        options={
          <div className='flex items-center gap-4 text-sm'>
            <label className='inline-flex items-center gap-2'>
              <span>Group bits</span>
              <select
                value={groupBits}
                onChange={(e) => setGroupBits(parseInt(e.target.value))}
                className='btn'
              >
                <option value={0}>None</option>
                <option value={4}>4</option>
                <option value={8}>8 (byte)</option>
              </select>
            </label>
          </div>
        }
      />
    </>
  );
}
