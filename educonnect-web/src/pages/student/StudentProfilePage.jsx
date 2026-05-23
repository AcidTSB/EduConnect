import { useEffect, useState } from 'react';
import { Award, BriefcaseBusiness, GraduationCap, Plus, UserRound } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Button } from '../../components/common/Button.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { SkillTagInput } from '../../components/form/SkillTagInput.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { useToast } from '../../hooks/useToast.jsx';
import { getMyProfile } from '../../services/studentService.js';

export default function StudentProfilePage() {
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    let cancelled = false;

    async function loadProfile() {
      setLoading(true);
      setError('');

      try {
        const data = await getMyProfile();
        if (!cancelled) {
          setProfile(data);
          setSkills(data?.skills || []);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError?.message || 'Unable to load profile');
          toast({ title: 'Load failed', description: loadError?.message || 'Unable to load profile', variant: 'danger' });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProfile();
    return () => {
      cancelled = true;
    };
  }, [toast]);

  if (loading) {
    return (
      <DashboardLayout role="student">
        <LoadingSkeleton rows={5} />
      </DashboardLayout>
    );
  }

  if (!profile || error) {
    return (
      <DashboardLayout role="student">
        <EmptyState title="Cannot load profile" description={error || 'Student profile not found'} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <Card className="overflow-hidden">
          <div className="h-40 bg-[linear-gradient(135deg,rgba(79,70,229,.9),rgba(6,182,212,.55),rgba(16,185,129,.45))]" />
          <div className="p-6">
            <div className="-mt-20 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-[1.75rem] border-4 border-white bg-primary-600 text-2xl font-black text-white shadow-soft">
                  NV
                </div>
                <div>
                  <p className="text-3xl font-extrabold tracking-tight text-ink">{profile.name}</p>
                  <p className="mt-2 text-sm text-body">{profile.major} · {profile.university}</p>
                </div>
              </div>
                <Button variant="secondary" onClick={() => toast({ title: 'Edit profile', description: 'Edit mode can be added in the next iteration.' })}>Edit Profile</Button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-sm text-body">
              <Badge tone="primary">{profile.location}</Badge>
              <Badge tone="emerald">Class of {profile.graduationYear}</Badge>
              <Badge tone="cyan">GPA {profile.gpa}</Badge>
              <Badge tone="slate">{profile.email}</Badge>
            </div>
          </div>
        </Card>

        <div className="grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <UserRound className="h-5 w-5 text-primary-600" />
                <h2 className="text-xl font-semibold text-ink">About me</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-body">{profile.bio}</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-primary-600" />
                  <h2 className="text-xl font-semibold text-ink">Education</h2>
                </div>
                <Button variant="ghost" size="sm"><Plus className="h-4 w-4" /> Add</Button>
              </div>
              <div className="mt-5 space-y-4 border-l border-border pl-5">
                <div>
                  <p className="font-medium text-ink">{profile.university}</p>
                  <p className="text-sm text-body">{profile.major} · 2022 - {profile.graduationYear}</p>
                </div>
                <div>
                  <p className="font-medium text-ink">High School of Excellence</p>
                  <p className="text-sm text-body">Advanced Mathematics · 2019 - 2022</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-primary-600" />
                <h2 className="text-xl font-semibold text-ink">Achievements</h2>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {['Dean’s List', 'Hackathon Winner', 'Research Assistant'].map((item) => (
                  <div key={item} className="rounded-2xl border border-border p-4 text-sm text-body">
                    <p className="font-medium text-ink">{item}</p>
                    <p className="mt-1">Portfolio-ready highlight card.</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <BriefcaseBusiness className="h-5 w-5 text-primary-600" />
                  <h2 className="text-xl font-semibold text-ink">Technical skills</h2>
                </div>
                <Button variant="ghost" size="sm"><Plus className="h-4 w-4" /> Add skill</Button>
              </div>
              <div className="mt-4">
                <SkillTagInput value={skills} onChange={setSkills} placeholder="e.g., Python, React..." />
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold text-ink">Languages</h2>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                  <span className="text-sm font-medium text-ink">English</span>
                  <Badge tone="primary">Native</Badge>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                  <span className="text-sm font-medium text-ink">Vietnamese</span>
                  <Badge tone="emerald">Native</Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
