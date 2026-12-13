import React from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { faHome, faList } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import AllTodos from './AllTodos';
import Home from './Home';

export default function Nav({ tasksByDay, onAdd, onToggle }) {
  return (
    <BrowserRouter>
      <nav aria-label="ToDo views" className="nav nav-pills gap-2 mb-3">
        <NavLink end to="/" className="nav-link">
          <FontAwesomeIcon icon={faHome} className="me-2" />Home
        </NavLink>
        <NavLink to="/all-todos" className="nav-link">
          <FontAwesomeIcon icon={faList} className="me-2" />All Todo Lists
        </NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home tasksByDay={tasksByDay} onAdd={onAdd} onToggle={onToggle} />} />
        <Route path="/all-todos" element={<AllTodos tasksByDay={tasksByDay} />} />
        <Route path="*" element={<h2>Page unavailable</h2>} />
      </Routes>
    </BrowserRouter>
  );
}
