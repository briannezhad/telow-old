import React, { FC, useEffect, useState } from 'react';
import './MenuSidebar.scss';
import { Divider, List, ListIcon, ListItem, Popover, PopoverArrow, PopoverBody, PopoverContent, PopoverTrigger, Stack } from '@chakra-ui/react';
import { NavLink, To } from 'react-router-dom';
import MenuItemNotification from '../Notifications/MenuItemNotification/MenuItemNotification';
import { prop } from '@mdxeditor/editor';

interface MenuItem {
  name: string;
  icon: any; 
  route: string;
  handler: () => void;
  external?: boolean;
}

interface MenuSidebarProps {
  notificationMenu?: boolean;
  menuItems: MenuItem[];
  bottomIcons?: MenuItem[];
  divider: boolean;
  iconColor?: string;
  popOverBackgroundColor?: string;
}

const MenuSidebar: FC<MenuSidebarProps> = (props) => {

  const renderLink = (item: MenuItem) => {
    return item.external ? (
      <a href={item.route} target="_blank" rel="noopener noreferrer">
        <ListIcon as={item.icon} fontSize={'22px'} />
      </a>
    ) : (
      <NavLink to={item.route}>
        <ListIcon as={item.icon} fontSize={'22px'} />
      </NavLink>
    );
  };

  return (
    <List spacing={6} textAlign={'center'} color={props.iconColor}>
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
            <PopoverContent>
              <PopoverArrow />
              <PopoverBody>{item.name}</PopoverBody>
            </PopoverContent>
          </Popover>
        )
      })}
      {props.divider && <Divider borderColor={props.iconColor} opacity={0.2} />}
      {props.bottomIcons && props.bottomIcons.map((icon) => (
          <Popover key={icon.name} trigger={'hover'} placement={'right'}>
            <PopoverTrigger>
              <ListItem onClick={icon.handler} cursor={'pointer'}>
                {renderLink(icon)}
              </ListItem>
            </PopoverTrigger>
            <PopoverContent background={props.popOverBackgroundColor}>
              <PopoverArrow />
              <PopoverBody>{icon.name}</PopoverBody>
            </PopoverContent>
          </Popover>
      ))}
      </Stack>
    </List>
  )
};

export default MenuSidebar;