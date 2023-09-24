import React from 'react';
import ReactDOM from 'react-dom';
import LiveSupport from './LiveSupport';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<LiveSupport />, div);
  ReactDOM.unmountComponentAtNode(div);
});