import { useAuth } from '../hooks/useAuth';
import { LogOut, User, Menu } from 'lucide-react';

export default function TopNavbar() {
  const { profile, user, role, signOut } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-10">
      <div className="flex items-center gap-4">
        {/* Mobile menu toggle placeholder */}
        <button className="md:hidden p-2 -ml-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100">
          <Menu className="w-5 h-5" />
        </button>
      </div>
      
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-3 text-right">
          <div className="hidden sm:block">
            <div className="text-sm font-semibold text-gray-900">{profile?.name || user?.email || 'User'}</div>
            <div className="text-xs text-primary-600 font-medium">{role || 'No Role'}</div>
          </div>
          <div className="w-9 h-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center border border-primary-200">
            <User className="w-5 h-5" />
          </div>
        </div>
        
        <div className="h-6 w-px bg-gray-200"></div>
        
        <button
          onClick={signOut}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
