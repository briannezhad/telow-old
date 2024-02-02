import React from 'react';
import ReactDOM from 'react-dom';
import DataStreams from './DataStreams';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<DataStreams />, div);
  ReactDOM.unmountComponentAtNode(div);
});
