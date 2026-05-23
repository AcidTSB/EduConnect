import { Chrome, Eye, EyeOff, GraduationCap, Lock, Mail, Users2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/common/Button.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Card } from '../../components/common/Card.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { getDashboardPath } from '../../utils/roles.js';
import { useToast } from '../../hooks/useToast.jsx';

const roles = [
  { id: 'student', label: 'Student', icon: GraduationCap },
  { id: 'provider', label: 'Educator', icon: Users2 },
  { id: 'admin', label: 'Admin', icon: Chrome },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState('student');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('student@example.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const session = await login({ email, password, role: selectedRole.toUpperCase() });
      toast({ title: 'Login successful', description: `Welcome back, ${session.user.fullName || session.user.name}` });
      navigate(getDashboardPath(session.user.role), { replace: true });
    } catch (submitError) {
      const message = submitError?.message || 'Unable to login';
      setError(message);
      toast({ title: 'Login failed', description: message, variant: 'danger' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-full bg-surface px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-white shadow-soft lg:grid-cols-2">
        <div className="hidden flex-col justify-between bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,.25),transparent_35%),linear-gradient(180deg,rgba(248,250,252,1),rgba(224,231,255,.45))] p-10 lg:flex">
          <div>
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 shadow-card">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-600 text-white">EC</div>
              <div>
                <p className="font-semibold text-ink">EduConnect</p>
                <p className="text-sm text-body">Academic Portal</p>
              </div>
            </div>
            <h1 className="mt-10 max-w-md text-4xl font-extrabold tracking-tight text-ink">
              Academic clarity cho mỗi lần đăng nhập.
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-body">
              Layout cân đối, illustration dạng card và role selector giả lập để demo các luồng Student, Provider và Admin.
            </p>
          </div>
          <Card className="max-w-md bg-white/90 p-5">
            <p className="text-sm font-semibold text-ink">Demo snapshot</p>
            <div className="mt-4 grid gap-3">
              {['Pending review', 'Bookmark saved', 'Deadline in 3 days'].map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-body">{item}</div>
              ))}
            </div>
          </Card>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-600">Welcome back</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">Sign in to EduConnect</h2>
              <p className="mt-2 text-sm text-body">Chọn vai trò demo để kiểm tra giao diện theo từng nhóm người dùng.</p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 rounded-2xl border border-border bg-slate-50 p-2">
              {roles.map((role) => {
                const Icon = role.icon;
                const active = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`rounded-xl px-3 py-3 text-sm font-medium transition ${active ? 'bg-white text-primary-700 shadow-sm' : 'text-body hover:text-ink'}`}
                  >
                    <Icon className="mx-auto h-4 w-4" />
                    <span className="mt-2 block">{role.label}</span>
                  </button>
                );
              })}
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <Input label="Email" placeholder="Enter your email" icon={Mail} value={email} onChange={(event) => setEmail(event.target.value)} error={Boolean(error)} helperText={error || ' '} />
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                icon={Lock}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                helperText="UI mock only - no real auth yet"
              />
              <button type="button" onClick={() => setShowPassword((value) => !value)} className="text-sm font-medium text-primary-700">
                {showPassword ? <EyeOff className="mr-2 inline h-4 w-4" /> : <Eye className="mr-2 inline h-4 w-4" />}
                {showPassword ? 'Hide password' : 'Show password'}
              </button>

              <div className="flex items-center justify-between text-sm text-body">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 rounded border-border text-primary-600 focus:ring-primary-300" />
                  Remember me
                </label>
                <a href="#" className="font-medium text-primary-700 hover:text-primary-800">
                  Forgot password?
                </a>
              </div>

              <Button className="w-full" size="lg" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </Button>
              <Button variant="secondary" className="w-full" size="lg">
                <Chrome className="h-4 w-4" /> Sign in with Google
              </Button>
            </form>

            <p className="mt-8 text-center text-sm text-body">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="font-semibold text-primary-700 hover:text-primary-800">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
