import CreatePostPage from './createPostPage';
import AuthGuard from '../../../components/auth/AuthGuard';

export default function Page() {
  return (
    <AuthGuard>
      <CreatePostPage />
    </AuthGuard>
  );
}
