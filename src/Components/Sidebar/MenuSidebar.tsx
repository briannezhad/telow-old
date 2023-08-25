import React, { FC } from 'react';
import './MenuSidebar.scss';
import { List, ListIcon, ListItem } from '@chakra-ui/react';
import { NavLink } from 'react-router-dom';

interface MenuSidebarProps {
  menuItems: {name: string, icon: any, route: string}[]
}

const MenuSidebar: FC<MenuSidebarProps> = (props) => {
  return (
    <List spacing={6} >
      {props.menuItems && props.menuItems.map((item)=>{
        return (
          <ListItem key={item.name}>
            <NavLink to={item.route}>
              <ListIcon as={item.icon} />
              {item.name}
            </NavLink>
          </ListItem>
        )
      })}
    </List>
  )
};

export default MenuSidebar;
