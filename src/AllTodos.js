import React from 'react';
import { days } from './TodoData';

export default function AllTodos({ tasksByDay }) {
  return (
    <>
      <h2>All Todo Lists</h2>
      {tasksByDay.map((tasks, index) => (
        <section key={days[index]} className="border rounded p-3 mb-2">
          <h3 className="h5">{days[index]}</h3>
          <ul className="mb-0">
            {tasks.map(({ id, title, done }) => (
              <li key={id}>{done ? <s>{title}</s> : title}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
