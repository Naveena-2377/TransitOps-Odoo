import { useAuthContext } from '../context/AuthContext';
import * as authService from '../services/authService';

export function useAuth() {
  const { user, profile, role, loading } = useAuthContext();

  return {
    user,
    profile,
    role,
    loading,
    isAuthenticated: !!user,
    signIn: authService.signIn,
    signUp: authService.signUp,
    signOut: authService.signOut,
  };
}
