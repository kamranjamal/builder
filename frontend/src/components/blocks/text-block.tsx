'use client';

export default function TextBlock({ content, onChange }: { content: string, onChange: (content: string) => void }) {
  return (
    <div style={{ padding: '10px', border: '1px solid #ccc', margin: '5px 0' }}>
      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%', border: 'none', resize: 'none' }}
      />
    </div>
  );
}
