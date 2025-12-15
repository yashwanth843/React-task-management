import { useDrag } from 'react-dnd';
import './index.css';

export default function TaskCard({ task }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'TASK',
    item: { id: task.id },
    collect: monitor => ({
      isDragging: monitor.isDragging()
    })
  }));
  return (
    <div ref={drag} className="task-card" style={{ opacity: isDragging ? 0.5 : 1 }}>
      {task.title}
    </div>
  );
}
