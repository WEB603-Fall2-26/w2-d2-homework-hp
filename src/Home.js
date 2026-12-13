import React from 'react';
import { Badge } from 'reactstrap';
import AddTodo from './AddTodo';
import Todos from './Todos';
import { days } from './TodoData';

export default function Home({ tasksByDay, onAdd, onToggle }) {
  const today = new Date().getDay();

  return (
    <>
      <p>Today is <Badge color="primary">{days[today]}</Badge></p>
      <Todos key={today} items={tasksByDay[today]} onToggle={(id) => onToggle(today, id)} />
      <AddTodo key={'form-' + today} onAdd={(title, note) => onAdd(today, title, note)} />
    </>
  );
}
