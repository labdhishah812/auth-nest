import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchProfile, logout } from '../redux/slices/authSlice';

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, isLoading } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Dashboard</h2>
        <p className="muted">Profile data from `/auth/profile`</p>
      </div>
      <div className="card">
        {isLoading ? (
          <p>Loading profile...</p>
        ) : (
          <>
            <p>
              <strong>Name:</strong> {user?.firstName} {user?.lastName}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
            <p>
              <strong>Role:</strong> {user?.role}
            </p>
          </>
        )}
      </div>
      <div className="card row">
        <Link to="/admin">
          <button type="button">Open Admin Route</button>
        </Link>
        <button type="button" className="danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
