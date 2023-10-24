import React from 'react';
import ReactDOM from 'react-dom';
import InstanceCards from './InstanceCards';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<InstanceCards />, div);
  ReactDOM.unmountComponentAtNode(div);
});