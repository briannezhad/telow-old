import React, { FC } from 'react';
import './Sidebar.scss';
import { List, ListIcon, ListItem } from '@chakra-ui/react';
import {RxComponentInstance} from 'react-icons/rx'
import {LiaBugSolid} from 'react-icons/lia'
import { NavLink } from 'react-router-dom';

interface SidebarProps {}

const Sidebar: FC<SidebarProps> = () => {
  return (
    <List spacing={4} >
      <ListItem>
        <NavLink to={'/'}>
          <ListIcon as={RxComponentInstance} />
          Sites
        </NavLink>
      </ListItem>
      <ListItem>
        <NavLink to={'/bugs'}>
          <ListIcon as={LiaBugSolid} />
          Bugs
        </NavLink>
      </ListItem>
    </List>
  )
};

export default Sidebar;
