import React from 'react';
import $ from 'jquery';
import { ListGroup, ListGroupItem } from 'reactstrap';
import { faCheck, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function Todos({ items, onToggle }) {
  const noteBox = React.useRef(null);
  const noteText = React.useRef(null);

  const showNote = (note) => {
    $(noteText.current).text(note || "No note for this task.");
    $(noteBox.current).show();
  };

  const closeNote = () => {
    $(noteBox.current).hide();
    $(noteText.current).empty();
  };

  return (
    <ListGroup>
      {items.map((item) => (
        <ListGroupItem key={item.id} className="d-flex align-items-center gap-2">
          <button type="button" className="btn btn-link text-start text-body flex-grow-1"
            style={{ textDecoration: item.done ? 'line-through' : 'none' }}
            onClick={() => showNote(item.note)}>
            {item.title}
          </button>
          <button type="button" className="btn btn-outline-primary"
            aria-label={item.done ? 'Mark incomplete: ' + item.title : 'Mark complete: ' + item.title}
            onClick={() => onToggle(item.id)}>
            <FontAwesomeIcon icon={item.done ? faTimes : faCheck} />
          </button>
        </ListGroupItem>
      ))}
      <div ref={noteBox} className="list-group-item todo-note">
        <div className="d-flex justify-content-between align-items-center gap-3">
          <span ref={noteText} aria-live="polite" />
          <button type="button" className="btn btn-sm btn-outline-secondary"
            onClick={closeNote}>Dismiss</button>
        </div>
      </div>
    </ListGroup>
  );
}
