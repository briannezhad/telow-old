import React from 'react';
import ReactDOM from 'react-dom';
import Subscription from './Subscription';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<Subscription />, div);
  ReactDOM.unmountComponentAtNode(div);
});