import { Filter, Search } from 'lucide-react';
import { Button } from '../common/Button.jsx';
import { Input } from '../common/Input.jsx';
import { Select } from '../common/Select.jsx';
import { Card } from '../common/Card.jsx';

const typeOptions = ['All', 'Scholarship', 'Course', 'Exchange Program', 'Research Internship', 'Competition', 'Grant'];
const modeOptions = ['All', 'Online', 'Offline'];
const majorOptions = ['All', 'Computer Science', 'Design', 'Business Analytics', 'STEM', 'Public Policy', 'All majors'];

export function OpportunityFilter({ filters, onChange, onReset, onApply, mobile = false }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-ink">
          <Filter className="h-4 w-4 text-primary-600" />
          <p className="font-semibold">Filters</p>
        </div>
        <button className="text-sm font-medium text-primary-700 hover:text-primary-800" type="button" onClick={onReset}>
          Clear all
        </button>
      </div>

      <div className="mt-4 space-y-4">
        <Input
          placeholder="Search titles, providers..."
          icon={Search}
          value={filters.keyword}
          onChange={(event) => onChange({ keyword: event.target.value })}
        />
        <Select label="Opportunity Type" value={filters.type} onChange={(event) => onChange({ type: event.target.value })}>
          {typeOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </Select>
        <Select label="Major" value={filters.major} onChange={(event) => onChange({ major: event.target.value })}>
          {majorOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </Select>
        <Select label="Mode" value={filters.mode} onChange={(event) => onChange({ mode: event.target.value })}>
          {modeOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </Select>
        <Input label="Deadline before" type="date" value={filters.deadline} onChange={(event) => onChange({ deadline: event.target.value })} />
        <Input
          label="Required skills"
          placeholder="React, Python, IELTS..."
          value={filters.skills}
          onChange={(event) => onChange({ skills: event.target.value })}
        />
      </div>

      <div className="mt-5 flex gap-3">
        <Button className="w-full" onClick={onApply}>
          Apply Filters
        </Button>
        {mobile ? (
          <Button variant="soft" className="w-full" onClick={onReset}>
            Reset
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
