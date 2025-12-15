import { useEffect, useState } from 'react';
import Login from './component/Login';
import AdminDashboard from './component/AdminDashboard';
import UserDashboard from './component/UserDashboard';
import { initData } from './utils/storage';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    initData();
  }, []);

  if (!currentUser) {
    return <Login setCurrentUser={setCurrentUser} />;
  }

  return currentUser.role === 'admin' ? (
    <AdminDashboard setCurrentUser={setCurrentUser} />
  ) : (
    <UserDashboard user={currentUser} setCurrentUser={setCurrentUser} />
  );
}

export default App;
