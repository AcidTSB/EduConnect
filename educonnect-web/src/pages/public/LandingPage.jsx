import { ArrowRight, BookOpen, CalendarCheck2, GraduationCap, Search, ShieldCheck, Sparkles, Users2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import { Button } from '../../components/common/Button.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Badge } from '../../components/common/Badge.jsx';

const features = [
  { icon: Search, title: 'Tìm kiếm cơ hội nhanh chóng', text: 'Lọc theo loại, ngành học, deadline và kỹ năng chỉ trong vài thao tác.' },
  { icon: BookOpen, title: 'Lưu và quản lý cơ hội quan tâm', text: 'Bookmark các cơ hội phù hợp để so sánh và quay lại dễ dàng.' },
  { icon: CalendarCheck2, title: 'Ứng tuyển dễ dàng', text: 'Form rõ ràng, CTA mạnh, theo dõi trạng thái ứng tuyển tiện lợi.' },
  { icon: ShieldCheck, title: 'Kết nối với tổ chức giáo dục', text: 'Thiết kế UI nghiêm túc, phù hợp demo cho trường, học bổng và agency.' },
];

const categories = [
  { title: 'Scholarship', icon: GraduationCap, tone: 'primary' },
  { title: 'Course', icon: BookOpen, tone: 'cyan' },
  { title: 'Exchange Program', icon: Users2, tone: 'emerald' },
  { title: 'Research Internship', icon: Sparkles, tone: 'amber' },
  { title: 'Competition', icon: ShieldCheck, tone: 'rose' },
];

const categoryToneMap = {
  primary: 'bg-primary-50 text-primary-600',
  cyan: 'bg-cyan-50 text-cyan-600',
  emerald: 'bg-accent-50 text-accent-600',
  amber: 'bg-amber-50 text-amber-600',
  rose: 'bg-rose-50 text-rose-600',
};

const steps = ['Tạo hồ sơ', 'Tìm cơ hội phù hợp', 'Lưu hoặc ứng tuyển'];

export default function LandingPage() {
  return (
    <PublicLayout>
      <div className="bg-surface">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(6,182,212,.14),transparent_30%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-24">
            <div className="max-w-2xl">
              <Badge tone="primary">Nền tảng học tập hiện đại</Badge>
              <h1 className="mt-6 text-4xl font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Kết nối sinh viên với những cơ hội học tập phù hợp
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-body">
                Tìm học bổng, khóa học, chương trình trao đổi và cơ hội nghiên cứu chỉ trong một nền tảng được thiết kế để rõ ràng, sạch sẽ và thân thiện.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button as={Link} to="/opportunities" size="lg">
                  Khám phá cơ hội <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as={Link} to="/register" size="lg" variant="secondary">
                  Tạo hồ sơ sinh viên
                </Button>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  ['1.2k+', 'opportunities'],
                  ['320+', 'providers'],
                  ['15k+', 'students'],
                  ['98%', 'demo ready'],
                ].map(([value, label]) => (
                  <Card key={label} className="p-4">
                    <p className="text-2xl font-extrabold text-ink">{value}</p>
                    <p className="mt-1 text-sm text-body">{label}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-6 rounded-[2rem] bg-hero-ribbon blur-3xl" />
              <Card className="relative overflow-hidden border-white/70 bg-white/85 p-5 shadow-soft">
                <div className="rounded-[2rem] bg-slate-900 p-5 text-white shadow-soft">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-white/60">EduConnect UI</p>
                      <h2 className="mt-2 text-2xl font-semibold">Opportunity feed</h2>
                    </div>
                    <div className="rounded-2xl bg-white/10 px-3 py-2 text-sm">Live mock</div>
                  </div>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl bg-white/10 p-4">
                      <p className="text-sm text-white/70">Saved</p>
                      <p className="mt-2 text-3xl font-extrabold">12</p>
                      <p className="mt-2 text-sm text-white/70">opportunities</p>
                    </div>
                    <div className="rounded-3xl bg-primary-500/25 p-4">
                      <p className="text-sm text-white/70">Deadline</p>
                      <p className="mt-2 text-3xl font-extrabold">3 days</p>
                      <p className="mt-2 text-sm text-white/70">left to apply</p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[
                    { title: 'Application Sent', desc: 'Just now', accent: 'bg-accent-50 text-accent-700' },
                    { title: 'Grant Match', desc: '$5,000', accent: 'bg-primary-50 text-primary-700' },
                  ].map((item) => (
                    <div key={item.title} className={`animate-float rounded-3xl border border-border p-4 shadow-card ${item.accent}`}>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="mt-2 text-lg font-semibold">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-600">Why EduConnect</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink">Gọn gàng, học thuật và rất dễ demo</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-soft">
                  <div className="inline-flex rounded-2xl bg-primary-50 p-3 text-primary-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-body">{feature.text}</p>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="opportunities" className="border-y border-border bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-600">Opportunity Categories</p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink">Các loại cơ hội chính</h2>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Card key={category.title} className="p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-soft">
                    <div className={`inline-flex rounded-2xl p-3 ${categoryToneMap[category.tone]}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-ink">{category.title}</h3>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-600">How It Works</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink">3 bước, rất dễ hiểu</h2>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {steps.map((step, index) => (
              <Card key={step} className="p-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-lg font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ink">{step}</h3>
                <p className="mt-2 text-sm leading-6 text-body">
                  {index === 0
                    ? 'Tạo hồ sơ sinh viên với ngành học, GPA và kỹ năng để hệ thống hiểu đúng bạn.'
                    : index === 1
                      ? 'Khám phá các cơ hội được trình bày bằng card và badge rõ ràng.'
                      : 'Lưu lại để xem sau hoặc nộp đơn ngay bằng CTA nổi bật.'}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
