import React from 'react';
import ReactDOM from 'react-dom';
import SideNav from './SideNav';

it('It should mount', () => {
  const div = document.createElement('div');
  // eslint-disable-next-line react/no-children-prop
  ReactDOM.render(<SideNav children={undefined} />, div);
  ReactDOM.unmountComponentAtNode(div);
});
