import React from 'react';
import ReactDOM from 'react-dom';
import BugDetails from './BugDetails';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<BugDetails />, div);
  ReactDOM.unmountComponentAtNode(div);
});