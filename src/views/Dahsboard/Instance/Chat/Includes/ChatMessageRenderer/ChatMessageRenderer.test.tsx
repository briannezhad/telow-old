import React from 'react';
import ReactDOM from 'react-dom';
import ChatMessageRenderer from './ChatMessageRenderer';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<ChatMessageRenderer message="" />, div);
  ReactDOM.unmountComponentAtNode(div);
});
