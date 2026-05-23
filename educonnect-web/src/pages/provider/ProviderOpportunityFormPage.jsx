import { Save, Send, Link2, CalendarDays, ListChecks, MapPin, BadgeInfo } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Button } from '../../components/common/Button.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Select } from '../../components/common/Select.jsx';
import { Textarea } from '../../components/common/Textarea.jsx';
import { FormSection } from '../../components/form/FormSection.jsx';
import { SkillTagInput } from '../../components/form/SkillTagInput.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { OpportunityTypeBadge } from '../../components/opportunity/OpportunityTypeBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { createOpportunity, getOpportunityById, updateOpportunity } from '../../services/opportunityService.js';

const defaultForm = {
  title: '',
  type: 'Scholarship',
  provider: '',
  location: '',
  description: '',
  major: '',
  gpa: '',
  deadline: '',
  format: 'Remote',
  applicationUrl: '',
  online: true,
  featured: false,
};

export default function ProviderOpportunityFormPage({ mode = 'create' }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(mode === 'edit');
  const [error, setError] = useState('');
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    let cancelled = false;

    async function loadOpportunity() {
      if (mode !== 'edit') {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const source = await getOpportunityById(id);
        if (!cancelled) {
          setForm({
            title: source.title || '',
            type: source.type || 'Scholarship',
            provider: source.provider || '',
            location: source.location || '',
            description: source.description || '',
            major: source.major || '',
            gpa: source.gpa || '',
            deadline: source.deadline || '',
            format: source.isOnline ? 'Remote' : 'Hybrid',
            applicationUrl: source.applicationUrl || '',
            online: Boolean(source.isOnline),
            featured: Boolean(source.featured),
          });
          setSkills(source.skills || []);
        }
      } catch (loadError) {
        if (!cancelled) setError(loadError?.message || 'Unable to load opportunity');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadOpportunity();
    return () => {
      cancelled = true;
    };
  }, [id, mode]);

  const preview = useMemo(
    () => ({
      title: form.title || 'Summer Software Engineering Internship',
      provider: form.provider || 'EduConnect Partner',
      location: form.location || 'Remote',
      deadline: form.deadline || '2025-12-31',
    }),
    [form.deadline, form.location, form.provider, form.title],
  );

  async function handleSubmit(event) {
    event.preventDefault();

    const payload = {
      ...form,
      skills,
      isOnline: form.format === 'Remote' || form.online,
      status: form.featured ? 'Open' : 'Draft',
    };

    if (mode === 'edit') {
      await updateOpportunity(id, payload);
      toast({ title: 'Opportunity updated' });
    } else {
      await createOpportunity(payload);
      toast({ title: 'Opportunity created' });
    }

    navigate('/provider/opportunities');
  }

  if (loading) {
    return (
      <DashboardLayout role="provider">
        <LoadingSkeleton rows={6} />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="provider">
        <EmptyState title="Cannot load opportunity" description={error} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="provider">
      <form className="grid gap-6 xl:grid-cols-[1.45fr_.75fr]" onSubmit={handleSubmit}>
        <div className="space-y-6">
          <FormSection title="Basic Information" description="Các trường chính cho opportunity." icon={BadgeInfo}>
            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Opportunity title" placeholder="e.g. Summer Software Engineering Internship" value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} />
              <Select label="Opportunity type" value={form.type} onChange={(event) => setForm((current) => ({ ...current, type: event.target.value }))}>
                {['Scholarship', 'Course', 'Exchange Program', 'Research Internship', 'Competition', 'Grant'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </Select>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Input label="Provider name" value={form.provider} onChange={(event) => setForm((current) => ({ ...current, provider: event.target.value }))} />
              <Input label="Location" value={form.location} onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))} icon={MapPin} />
            </div>
            <div className="mt-4">
              <Textarea label="Detailed description" placeholder="Describe the responsibilities, benefits, and overall scope..." value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} />
            </div>
          </FormSection>

          <FormSection title="Application Requirements" description="Tập trung vào kỹ năng và tiêu chí phù hợp." icon={ListChecks}>
            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Target majors" placeholder="e.g. STEM, Business" value={form.major} onChange={(event) => setForm((current) => ({ ...current, major: event.target.value }))} />
              <Input label="Minimum GPA" placeholder="e.g. 3.0" value={form.gpa} onChange={(event) => setForm((current) => ({ ...current, gpa: event.target.value }))} />
            </div>
            <div className="mt-4">
              <p className="mb-2 text-sm font-medium text-ink">Required skills</p>
              <SkillTagInput value={skills} onChange={setSkills} />
            </div>
          </FormSection>

          <FormSection title="Time and Format" description="Deadline và hình thức nộp hồ sơ." icon={CalendarDays}>
            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Application deadline" type="date" value={form.deadline} onChange={(event) => setForm((current) => ({ ...current, deadline: event.target.value }))} />
              <Select label="Format" value={form.format} onChange={(event) => setForm((current) => ({ ...current, format: event.target.value }))}>
                {['In-person', 'Remote', 'Hybrid'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </Select>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm text-body"><input type="checkbox" checked={form.online} onChange={(event) => setForm((current) => ({ ...current, online: event.target.checked }))} className="h-4 w-4 rounded border-border text-primary-600" /> Online</label>
              <label className="flex items-center gap-2 text-sm text-body"><input type="checkbox" checked={form.featured} onChange={(event) => setForm((current) => ({ ...current, featured: event.target.checked }))} className="h-4 w-4 rounded border-border text-primary-600" /> Featured</label>
            </div>
          </FormSection>

          <FormSection title="Application Link" description="CTA trỏ ra form ngoài hoặc website partner." icon={Link2}>
            <div className="grid gap-4 md:grid-cols-[1fr_auto]">
              <Input label="External application URL" placeholder="https://..." value={form.applicationUrl} onChange={(event) => setForm((current) => ({ ...current, applicationUrl: event.target.value }))} />
              <Button variant="secondary" className="self-end" type="button">Test Link</Button>
            </div>
          </FormSection>

          <div className="flex flex-wrap gap-3">
            <Button variant="soft" type="submit"><Save className="h-4 w-4" /> Save Draft</Button>
            <Button type="submit"><Send className="h-4 w-4" /> Publish</Button>
          </div>
        </div>

        <aside className="space-y-4 xl:sticky xl:top-24 xl:h-fit">
          <Card className="p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Student preview</p>
            <div className="mt-4 rounded-3xl bg-slate-50 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-600 text-white">EC</div>
                <div>
                  <p className="font-semibold text-ink">{preview.title}</p>
                  <p className="text-sm text-body">{preview.provider}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <OpportunityTypeBadge type={form.type} />
                <Badge tone="slate">{form.format}</Badge>
              </div>
              <div className="mt-4 rounded-2xl border border-border bg-white p-4 text-sm text-body">
                Deadline: {preview.deadline}
              </div>
              <Button className="mt-4 w-full" type="button">Apply Now</Button>
            </div>
          </Card>

          <Card className="p-5">
            <p className="text-sm font-semibold text-ink">Preview note</p>
            <p className="mt-2 text-sm leading-6 text-body">
              Đây là preview đồng bộ với form hiện tại để kiểm tra trước khi lưu dữ liệu.
            </p>
          </Card>
        </aside>
      </form>
    </DashboardLayout>
  );
}
