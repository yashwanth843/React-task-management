import { useState } from 'react';
import { getUsers } from '../../utils/storage';
import './index.css';

export default function Login({ setCurrentUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const user = getUsers().find(
      u => u.username === username && u.password === password
    );

    if (!user) {
      setError('Invalid credentials');
      return;
    }
    setCurrentUser(user);
  };
  return (
    <div className="login">
      <form onSubmit={handleLogin}>
        <h2>Task Manager Login</h2>
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}
