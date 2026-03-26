import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchAdminData } from '../redux/slices/authSlice';

export function AdminPage() {
  const dispatch = useAppDispatch();
  const { adminMessage, error } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchAdminData());
  }, [dispatch]);

  return (
    <div className="page">
      <div className="card">
        <h2>Admin Page</h2>
        <p className="muted">Protected with admin role.</p>
      </div>
      <div className="card">
        {error ? <p className="error">{error}</p> : null}
        <p>{adminMessage || 'Fetching admin response...'}</p>
      </div>
      <div className="card">
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    </div>
  );
}
