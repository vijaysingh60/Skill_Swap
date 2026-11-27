import { Navigate, Outlet } from 'react-router-dom';
import { useCurrentUser } from '../context/AuthContext';

/** Route guard for the student/instructor pages. Admin accounts manage the platform, not use it as a
 * student or instructor, so they're kept in the Admin area instead. */
export default function RequireStudent() {
  const user = useCurrentUser();
  if (user.role === 'admin') return <Navigate to="/admin" replace />;
  return <Outlet />;
}
