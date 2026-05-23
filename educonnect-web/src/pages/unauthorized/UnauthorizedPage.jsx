import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../../components/layout/PublicLayout.jsx';
import { Card } from '../../components/common/Card.jsx';
import { Button } from '../../components/common/Button.jsx';

export default function UnauthorizedPage() {
  return (
    <PublicLayout compact>
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <Card className="p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-ink">Bạn không có quyền truy cập</h1>
          <p className="mt-3 text-sm leading-6 text-body">Vai trò hiện tại không phù hợp với trang này. Hãy quay lại dashboard đúng vai trò của bạn.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Button as={Link} to="/login" variant="secondary">Go to login</Button>
            <Button as={Link} to="/">Back home</Button>
          </div>
        </Card>
      </div>
    </PublicLayout>
  );
}
