import { useEffect, useState } from 'react';
import { getTasks, saveTasks, getUsers } from '../../utils/storage';
import TaskForm from '../TaskForm';
import TaskCard from '../TaskCard';
import UserCard from '../UserCard';
import './index.css';

export default function AdminDashboard({ setCurrentUser }) {
  const [tasks, setTasks] = useState([]);
  const users = getUsers().filter(u => u.role === 'user');

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const reassignTask = (taskId, userId) => {
    const currentTasks = getTasks();
    const updatedTasks = currentTasks.map(task =>
      task.id === taskId
        ? { ...task, assigneeId: Number(userId) }
        : task
    );
    saveTasks(updatedTasks);
    setTasks(updatedTasks);
  };
  return (
    <div className="admin">
      <div className="header">
        <h2>Admin Dashboard</h2>
        <button
          className="logout-btn"
          onClick={() => setCurrentUser(null)}>
          Logout
        </button>
      </div>
      <TaskForm setTasks={setTasks} />
      <div className="board">
        <div className="tasks">
          <h3>Tasks</h3>
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
        <div className="users">
          <h3>Users</h3>
          {users.map(user => (
            <UserCard
              key={user.id}
              user={user}
              onDropTask={reassignTask}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
