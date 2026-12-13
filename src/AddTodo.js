import React from 'react';

export default function AddTodo({ onAdd }) {
  const [title, setTitle] = React.useState('');
  const [note, setNote] = React.useState('');
  const titleInput = React.useRef(null);

  function submit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), note.trim());
    setTitle('');
    setNote('');
    titleInput.current.focus();
  }

  return (
    <form className="border rounded p-3 mt-3" onSubmit={submit}>
      <h2 className="h5">Add a task</h2>
      <label className="form-label" htmlFor="addTodoItem">Task</label>
      <input className="form-control mb-2" id="addTodoItem" name="addTodoItem"
        ref={titleInput} value={title} onChange={(event) => setTitle(event.target.value)} required />
      <label className="form-label" htmlFor="addTodoNote">Note</label>
      <input className="form-control mb-3" id="addTodoNote" name="addTodoNote"
        value={note} onChange={(event) => setNote(event.target.value)} />
      <button type="submit" className="btn btn-primary">Add task</button>
    </form>
  );
}
