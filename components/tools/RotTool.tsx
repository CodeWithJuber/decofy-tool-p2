// components/tools/RotTool.tsx  (NEW FILE)
'use client';
import ToolShell from '@/components/ToolShell';
import { ToolConfig } from '@/types/tool';
import { useState } from 'react';
import { caesarShift } from '@/lib/codec';

export default function RotTool() {
  const [shift, setShift] = useState(13);

  const config: ToolConfig = {
    id: 'rot',
    title: 'ROT / Caesar Cipher',
    description: 'Apply a Caesar shift (0–25). ROT13 preset included.',
    hasDirection: false,
    transform: (input: string) => {
      if (!input) return '';
      return caesarShift(input, shift);
    },
  };

  return (
    <>
      <h1 className='text-2xl font-bold'>ROT / Caesar Cipher</h1>
      <p className='opacity-80'>
        Shift letters by N positions. Non-letters pass through unchanged.
      </p>
      <ToolShell
        config={config}
        initialDirection='encode'
        sampleInput={'Attack at dawn!'}
        options={
          <div className='flex items-center gap-4 text-sm'>
            <label className='inline-flex items-center gap-2'>
              <span>Shift:</span>
              <input
                type='range'
                min={0}
                max={25}
                value={shift}
                onChange={(e) => setShift(parseInt(e.target.value))}
              />
              <span className='badge w-10 text-center'>{shift}</span>
            </label>
            <button className='btn' onClick={() => setShift(13)}>
              ROT13
            </button>
            <button className='btn' onClick={() => setShift(0)}>
              Reset
            </button>
          </div>
        }
      />
    </>
  );
}
