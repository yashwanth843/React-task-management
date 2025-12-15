import { useEffect, useState } from 'react';
import { getTasks, saveTasks } from '../../utils/storage';
import './index.css';

export default function UserDashboard({ user, setCurrentUser }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(
      getTasks().filter(
        t => Number(t.assigneeId) === Number(user.id)
      )
    );
  }, [user.id]);

  const completeTask = (id) => {
    const updated = getTasks().map(task =>
      task.id === id
        ? { ...task, status: 'Completed' }
        : task
    );
    saveTasks(updated);
    setTasks(
      updated.filter(
        t => Number(t.assigneeId) === Number(user.id)
      )
    );
  };

  return (
    <div className="user">
      <div className="header">
        <h2>My Tasks</h2>
        <button
          className="logout-btn"
          onClick={() => setCurrentUser(null)}>
          Logout
        </button>
      </div>
      {tasks.map(task => (
        <div key={task.id} className="task">
          <h4>{task.title}</h4>
          <p>{task.description}</p>
          <button
            disabled={task.status === 'Completed'}
            onClick={() => completeTask(task.id)}>
            {task.status}
          </button>
        </div>
      ))}
    </div>
  );
}
