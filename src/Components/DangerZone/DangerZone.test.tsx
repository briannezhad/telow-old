import React from 'react';
import ReactDOM from 'react-dom';
import DangerZone from './DangerZone';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<DangerZone />, div);
  ReactDOM.unmountComponentAtNode(div);
});