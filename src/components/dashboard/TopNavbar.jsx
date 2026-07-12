import { useAuth } from '../../hooks/useAuth';

export default function TopNavbar() {
  const { user, role, signOut } = useAuth();

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <div />
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-sm font-semibold">{user?.email || 'Guest'}</div>
          <div className="text-xs text-gray-500">{role || ''}</div>
        </div>
        <button
          onClick={signOut}
          className="text-sm text-red-600 hover:underline"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
