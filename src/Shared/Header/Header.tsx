import React, { FC } from 'react';
import './Header.scss'
import Nav from '../../Components/Nav/Nav';

interface HeaderProps {
    title: string;
}

const Header: FC<HeaderProps> = (props) => {
    document.title = props.title
    return (
        <Nav />
    )
};


export default Header;
