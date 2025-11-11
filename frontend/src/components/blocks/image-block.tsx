'use client';

import Image from 'next/image';

export default function ImageBlock({ content, onChange }: { content: string, onChange: (content: string) => void }) {
  return (
    <div style={{ padding: '10px', border: '1px solid #ccc', margin: '5px 0' }}>
      <Image
        src={content}
        alt="Placeholder"
        width={150}
        height={150}
        style={{ maxWidth: '100%' }}
      />
      <input
        type="text"
        value={content}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%', marginTop: '5px' }}
      />
    </div>
  );
}
