import { useAuth } from '../hooks/useAuth';

export default function RoleGuard({ children, allowedRoles }) {
  const { role, loading } = useAuth();

  if (loading) return null; // Loading state should be handled by the parent

  if (allowedRoles && !allowedRoles.includes(role)) {
    return null; // Don't render the children if the role is not allowed
  }

  return children;
}
