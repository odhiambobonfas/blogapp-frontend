import EditPostPage from './editPostPage';
import AuthGuard from '../../../../components/auth/AuthGuard';

export default function Page() {
  return (
    <AuthGuard>
      <EditPostPage />
    </AuthGuard>
  );
}
