import React from 'react';
import ReactDOM from 'react-dom';
import Bugs from './Bugs';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<Bugs />, div);
  ReactDOM.unmountComponentAtNode(div);
});