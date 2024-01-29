import React from 'react';
import ReactDOM from 'react-dom';
import LanguageIcons from './LanguageIcons';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<LanguageIcons />, div);
  ReactDOM.unmountComponentAtNode(div);
});
