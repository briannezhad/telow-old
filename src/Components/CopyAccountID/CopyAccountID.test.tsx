import React from 'react';
import ReactDOM from 'react-dom';
import CopyAccountID from './CopyAccountID';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<CopyAccountID />, div);
  ReactDOM.unmountComponentAtNode(div);
});