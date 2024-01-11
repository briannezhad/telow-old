import React from 'react';
import ReactDOM from 'react-dom';
import ReportList from './ReportList';
import { Bug } from '../../../../../API/Model/Bugs.model';

it('It should mount', () => {
  const div = document.createElement('div');
  ReactDOM.render(<ReportList reports={[]} onReportSelect={function (bug: Bug): void {
    throw new Error('Function not implemented.');
  } } />, div);
  ReactDOM.unmountComponentAtNode(div);
});