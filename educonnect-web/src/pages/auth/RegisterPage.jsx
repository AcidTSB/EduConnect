import { GraduationCap, Building2, UserRound, Mail, Lock } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/common/Button.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Card } from '../../components/common/Card.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../hooks/useToast.jsx';

const roles = [
  { id: 'student', label: 'Student', icon: GraduationCap },
  { id: 'provider', label: 'Provider', icon: Building2 },
];

export default function RegisterPage() {
  const [selectedRole, setSelectedRole] = useState('student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    if (password !== confirmPassword) {
      const message = 'Passwords do not match';
      setError(message);
      toast({ title: 'Register failed', description: message, variant: 'danger' });
      setLoading(false);
      return;
    }

    try {
      await register({ fullName, email, password, role: selectedRole.toUpperCase() });
      toast({ title: 'Register successful', description: 'You can sign in now.' });
      navigate('/login', { replace: true });
    } catch (submitError) {
      const message = submitError?.message || 'Unable to register';
      setError(message);
      toast({ title: 'Register failed', description: message, variant: 'danger' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-full bg-surface px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-white shadow-soft lg:grid-cols-[.92fr_1.08fr]">
        <div className="hidden flex-col justify-between bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,.2),transparent_35%),linear-gradient(180deg,rgba(248,250,252,1),rgba(224,231,255,.5))] p-10 lg:flex">
          <div>
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 shadow-card">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-600 text-white">EC</div>
              <div>
                <p className="font-semibold text-ink">EduConnect</p>
                <p className="text-sm text-body">Academic Portal</p>
              </div>
            </div>
            <h1 className="mt-10 max-w-md text-4xl font-extrabold tracking-tight text-ink">Join the academic community.</h1>
            <p className="mt-4 max-w-md text-base leading-7 text-body">
              Form đăng ký chia role bằng card, trực quan và phù hợp demo UI cho đồ án hoặc portfolio.
            </p>
          </div>
          <Card className="max-w-md bg-white/90 p-5">
            <p className="text-sm font-semibold text-ink">Why users like it</p>
            <div className="mt-4 grid gap-3">
              {['Minimal steps', 'Role-based entry', 'Ready for auth later'].map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-body">
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-600">Create account</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">Register to EduConnect</h2>
            <p className="mt-2 text-sm text-body">Chọn vai trò bằng card thay vì select để UI trực quan hơn.</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {roles.map((role) => {
                const Icon = role.icon;
                const active = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`rounded-2xl border p-5 text-left transition-all ${active ? 'border-primary-300 bg-primary-50 shadow-sm' : 'border-border bg-white hover:border-primary-200'}`}
                  >
                    <Icon className={`h-6 w-6 ${active ? 'text-primary-700' : 'text-slate-500'}`} />
                    <p className="mt-4 text-lg font-semibold text-ink">{role.label}</p>
                    <p className="mt-1 text-sm text-body">{role.id === 'student' ? 'Tìm và lưu cơ hội học tập' : 'Đăng và quản lý opportunity'}</p>
                  </button>
                );
              })}
            </div>

            <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
              <Input label="Full name" placeholder="Jane Doe" icon={UserRound} value={fullName} onChange={(event) => setFullName(event.target.value)} error={Boolean(error)} helperText={error || ' '} />
              <Input label="University Email" placeholder="jane.doe@university.edu" icon={Mail} value={email} onChange={(event) => setEmail(event.target.value)} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Password" type="password" placeholder="••••••••" icon={Lock} value={password} onChange={(event) => setPassword(event.target.value)} />
                <Input label="Confirm password" type="password" placeholder="••••••••" icon={Lock} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
              </div>

              <label className="flex items-start gap-3 rounded-2xl border border-border bg-slate-50 p-4 text-sm text-body">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-border text-primary-600 focus:ring-primary-300" />
                <span>
                  I agree to the <a href="#" className="font-medium text-primary-700">Terms of Service</a> and{' '}
                  <a href="#" className="font-medium text-primary-700">Privacy Policy</a>.
                </span>
              </label>

              <Button className="w-full" size="lg" disabled={loading}>
                {loading ? 'Creating...' : 'Create Account'}
              </Button>
            </form>

            <p className="mt-8 text-center text-sm text-body">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-primary-700 hover:text-primary-800">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
