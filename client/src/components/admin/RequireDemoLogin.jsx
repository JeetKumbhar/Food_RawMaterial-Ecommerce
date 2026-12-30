import { Navigate, Outlet } from 'react-router-dom'
import { isSignedIn } from '../../services/adminService'

export default function RequireDemoLogin() {
  return isSignedIn() ? <Outlet /> : <Navigate to="/admin/login" replace />
}
