import React, { FC } from 'react';
import './Header.scss';
import Nav from './Nav/Nav';

interface HeaderProps {
  title: string;
}

const Header: FC<HeaderProps> = ({ title }) => {
  document.title = title;
  return <Nav />;
};

export default Header;
