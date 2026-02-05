'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../firebase/userService';
import Loader from '../../components/ui/Loader';
import Alert from '../../components/ui/Alert';
import Button from '../../components/ui/Button';
import { formatDate } from '../../utils/formatDate';
import styles from './adminPage.module.css';

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    checkAdminAndFetch();
  }, [user]);

  const checkAdminAndFetch = async () => {
    if (!user) {
      router.push('/auth/login');
      return;
    }

    try {
      const adminStatus = await userService.isAdmin(user.uid);
      
      if (!adminStatus) {
        setError('You do not have admin privileges');
        setTimeout(() => router.push('/'), 2000);
        return;
      }

      setIsAdmin(true);
      await fetchUsers();
    } catch (err) {
      setError('Error checking admin status');
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to load users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (userId) => {
    try {
      await userService.approveUser(userId);
      setSuccess('User approved successfully');
      await fetchUsers();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to approve user');
      console.error(err);
    }
  };

  const handleReject = async (userId) => {
    try {
      await userService.rejectUser(userId);
      setSuccess('User rejected');
      await fetchUsers();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to reject user');
      console.error(err);
    }
  };

  const handleMakeAdmin = async (userId) => {
    if (!confirm('Are you sure you want to make this user an admin?')) {
      return;
    }

    try {
      await userService.makeAdmin(userId);
      setSuccess('User is now an admin');
      await fetchUsers();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to make user admin');
      console.error(err);
    }
  };

  if (loading) {
    return <Loader text="Loading admin panel..." />;
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Admin Dashboard</h1>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} />}

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <h3>Total Users</h3>
          <p className={styles.statNumber}>{users.length}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Pending Approval</h3>
          <p className={styles.statNumber}>
            {users.filter(u => u.role === 'pending').length}
          </p>
        </div>
        <div className={styles.statCard}>
          <h3>Approved Authors</h3>
          <p className={styles.statNumber}>
            {users.filter(u => u.role === 'author').length}
          </p>
        </div>
        <div className={styles.statCard}>
          <h3>Admins</h3>
          <p className={styles.statNumber}>
            {users.filter(u => u.role === 'admin').length}
          </p>
        </div>
      </div>

      <div className={styles.usersSection}>
        <h2 className={styles.sectionTitle}>All Users</h2>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((userItem) => (
                <tr key={userItem.id}>
                  <td>{userItem.name}</td>
                  <td>{userItem.email}</td>
                  <td>
                    <span className={`${styles.badge} ${styles[userItem.role]}`}>
                      {userItem.role}
                    </span>
                  </td>
                  <td>
                    <span className={`${styles.badge} ${userItem.approved ? styles.approved : styles.pending}`}>
                      {userItem.approved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td>{formatDate(userItem.createdAt)}</td>
                  <td className={styles.actions}>
                    {userItem.role === 'pending' && (
                      <Button
                        onClick={() => handleApprove(userItem.id)}
                        variant="primary"
                        className={styles.actionBtn}
                      >
                        Approve
                      </Button>
                    )}
                    {userItem.role === 'author' && (
                      <>
                        <Button
                          onClick={() => handleReject(userItem.id)}
                          variant="secondary"
                          className={styles.actionBtn}
                        >
                          Revoke
                        </Button>
                        <Button
                          onClick={() => handleMakeAdmin(userItem.id)}
                          variant="primary"
                          className={styles.actionBtn}
                        >
                          Make Admin
                        </Button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
