import React from 'react';
import ReactDOM from 'react-dom';
import ReportList from './BugsList';
import { Bug } from '../../../../../Apollo/Model/Bugs.model';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<ReportList bugs={[]} onBugSelect={function (bug: Bug): void {
    throw new Error('Function not implemented.');
  } } />, div);
  ReactDOM.unmountComponentAtNode(div);
});