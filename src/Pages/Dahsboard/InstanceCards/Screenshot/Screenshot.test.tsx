import React from 'react';
import ReactDOM from 'react-dom';
import Screenshot from './Screenshot';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<Screenshot url='' />, div);
  ReactDOM.unmountComponentAtNode(div);
});