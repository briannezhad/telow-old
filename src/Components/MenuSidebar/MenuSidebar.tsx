import React, { FC, useEffect, useState } from 'react';
import './MenuSidebar.scss';
import { List, ListIcon, ListItem, Popover, PopoverArrow, PopoverBody, PopoverContent, PopoverTrigger, Stack } from '@chakra-ui/react';
import { NavLink } from 'react-router-dom';
import MenuItemNotification from '../Notifications/MenuItemNotification/MenuItemNotification';


interface MenuSidebarProps {
  notificationMenu?: boolean,
  menuItems: {name: string, icon: any, route: string, handler: any}[]
}

const MenuSidebar: FC<MenuSidebarProps> = (props) => {
  return (
    <List spacing={6} textAlign={'center'}>
      <Stack direction={{base: 'row', md: 'column'}} gap={7} justifyContent={'space-between'}>
      {props.notificationMenu && 
        <MenuItemNotification popover={true} />
      }
      {props.menuItems && props.menuItems.map((item)=>{
        return (
          <Popover key={item.name} trigger={'hover'} placement={'right'} >
            <PopoverTrigger>
              <ListItem onClick={item.handler} cursor={'pointer'}>
              <NavLink to={item.route}>
                <ListIcon margin={0} as={item.icon} fontSize={'22px'}/>
              </NavLink>
            </ListItem>
            </PopoverTrigger>
            <PopoverContent maxWidth={'100px'}>
              <PopoverArrow />
              <PopoverBody>{item.name}</PopoverBody>
            </PopoverContent>
          </Popover>
        )
      })}
      </Stack>
    </List>
  )
};

export default MenuSidebar;
