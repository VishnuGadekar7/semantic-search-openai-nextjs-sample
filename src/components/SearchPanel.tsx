import { useState } from 'react';
import { Input } from 'baseui/input';
import { Button } from 'baseui/button';

export const SearchPanel = ({ onSearch }: { onSearch: (q: string, filters?: any) => void }) => {
  const [q, setQ] = useState('');
  return (
    <div style={{ padding: 12 }}>
      <Input value={q} placeholder="Search IT tickets / KB..." onChange={(e: any) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') onSearch(q); }} />
      <div style={{ marginTop: 8 }}>
        <Button onClick={() => onSearch(q)}>Search</Button>
      </div>
    </div>
  );
};
