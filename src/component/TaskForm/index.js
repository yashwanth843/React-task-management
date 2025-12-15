import { useState } from 'react';
import { getTasks, saveTasks, getUsers } from '../../utils/storage';
import { v4 as uuid } from 'uuid';
import './index.css';

export default function TaskForm({ setTasks }) {
  const users = getUsers().filter(u => u.role === 'user');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [assignee, setAssignee] = useState(users[0]?.id);

  const createTask = () => {
    if (!title || !desc) return;
    const newTask = {
      id: uuid(),
      title,
      description: desc,
      assigneeId: Number(assignee),
      status: 'Pending'
    };
    const updatedTasks = [...getTasks(), newTask];
    saveTasks(updatedTasks);
    setTasks(updatedTasks);
    setTitle('');
    setDesc('');
  };
  return (
    <div className="task-form">
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
      <select onChange={e => setAssignee(e.target.value)}>
        {users.map(u => (
          <option key={u.id} value={u.id}>{u.username}</option>
        ))}
      </select>
      <button onClick={createTask}>Add Task</button>
    </div>
  );
}
