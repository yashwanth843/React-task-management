import { useDrop } from 'react-dnd';
import './index.css';

export default function UserCard({ user, onDropTask }) {
  const [, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: item => onDropTask(item.id, user.id)
  }));
  return (
    <div ref={drop} className="user-card">
      {user.username}
    </div>
  );
}
