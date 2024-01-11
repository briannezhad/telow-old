import React from 'react';
import ReactDOM from 'react-dom';
import BugAI from './BugAI';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<BugAI />, div);
  ReactDOM.unmountComponentAtNode(div);
});