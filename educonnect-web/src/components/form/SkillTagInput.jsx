import { useMemo, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '../common/Button.jsx';
import { Input } from '../common/Input.jsx';

export function SkillTagInput({ value = [], onChange, placeholder = 'Type and press Enter' }) {
  const [draft, setDraft] = useState('');
  const tags = useMemo(() => value.filter(Boolean), [value]);

  function addTag(nextTag) {
    const normalized = nextTag.trim();
    if (!normalized || tags.includes(normalized)) return;
    onChange([...tags, normalized]);
    setDraft('');
  }

  function removeTag(tag) {
    onChange(tags.filter((item) => item !== tag));
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => removeTag(tag)}
            className="inline-flex items-center gap-1 rounded-full border border-primary-100 bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary-700 transition hover:bg-primary-100"
          >
            {tag}
            <X className="h-3.5 w-3.5" />
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <Input
          placeholder={placeholder}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ',') {
              event.preventDefault();
              addTag(draft);
            }
          }}
        />
        <Button type="button" variant="soft" onClick={() => addTag(draft)}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
