import React, { Component } from 'react';
import Nav from './Nav';
import { TodoData } from './TodoData';
import './styles.css';

export default class App extends Component {
  state = { tasksByDay: TodoData };

  addTodo = (day, title, note) => {
    this.setState(({ tasksByDay }) => ({
      tasksByDay: tasksByDay.map((items, index) => {
        if (index !== day) return items;
        const id = items.reduce((highest, item) => Math.max(highest, item.id), 0) + 1;
        return [...items, { id, title, note, done: false }];
      })
    }));
  };

  toggleTodo = (day, id) => {
    this.setState(({ tasksByDay }) => ({
      tasksByDay: tasksByDay.map((items, index) => index === day
        ? items.map((item) => item.id === id ? { ...item, done: !item.done } : item)
        : items)
    }));
  };

  render() {
    return (
      <main className="container py-4 todo">
        <h1>Todo List v4</h1>
        <Nav tasksByDay={this.state.tasksByDay} onAdd={this.addTodo} onToggle={this.toggleTodo} />
      </main>
    );
  }
}
