import React from 'react';
import ReactDOM from 'react-dom';
import BugNotes from './BugNotes';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<BugNotes />, div);
  ReactDOM.unmountComponentAtNode(div);
});