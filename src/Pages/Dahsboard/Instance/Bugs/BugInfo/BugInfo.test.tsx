import React from 'react';
import ReactDOM from 'react-dom';
import BugInfo from './BugInfo';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<BugInfo bug={undefined} />, div);
  ReactDOM.unmountComponentAtNode(div);
});