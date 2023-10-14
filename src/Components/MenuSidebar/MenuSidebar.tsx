import React, { FC } from 'react';
import './MenuSidebar.scss';
import { List, ListIcon, ListItem } from '@chakra-ui/react';
import { NavLink } from 'react-router-dom';

interface MenuSidebarProps {
  menuItems: {name: string, icon: any, route: string, handler: any}[]
}

const MenuSidebar: FC<MenuSidebarProps> = (props) => {
  return (
    <List spacing={6} textAlign={'center'}>
      {props.menuItems && props.menuItems.map((item)=>{
        return (
          <ListItem key={item.name} onClick={item.handler} cursor={'pointer'}>
            <NavLink to={item.route}>
              <ListIcon margin={0} as={item.icon} fontSize={'22px'}/>
            </NavLink>
          </ListItem>
        )
      })}
    </List>
  )
};

export default MenuSidebar;
