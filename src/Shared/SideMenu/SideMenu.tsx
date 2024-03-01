import React, { FC } from 'react';
import './SideMenu.scss';
import {
  As,
  Divider,
  List,
  ListIcon,
  ListItem,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Stack,
  VisuallyHidden,
} from '@chakra-ui/react';
import { NavLink } from 'react-router-dom';
import MenuItemNotification from './Notifications/MenuItemNotification/MenuItemNotification';

interface MenuItem {
  name: string;
  icon: As;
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
  enablePopover?: boolean;
}

const MenuSidebar: FC<MenuSidebarProps> = ({
  notificationMenu,
  menuItems,
  bottomIcons,
  divider,
  iconColor,
  popOverBackgroundColor,
  enablePopover,
}) => {
  const renderLink = (item: MenuItem) => {
    return item.external ? (
      <a href={item.route} target="_blank" rel="noopener noreferrer">
        <ListIcon as={item.icon} fontSize="22px" />
        <VisuallyHidden>{item.name}</VisuallyHidden>
      </a>
    ) : (
      <NavLink to={item.route}>
        <ListIcon as={item.icon} fontSize="22px" />
        <VisuallyHidden>{item.name}</VisuallyHidden>
      </NavLink>
    );
  };

  return (
    <List spacing={6} textAlign="center" color={iconColor}>
      <Stack
        direction={{ base: 'row', md: 'column' }}
        gap={7}
        justifyContent="space-between"
      >
        {/* {notificationMenu && <MenuItemNotification popover />} */}

        {menuItems &&
          menuItems.map((item) => {
            return (
              <Popover key={item.name} trigger="hover" placement="right">
                <PopoverTrigger>
                  <ListItem onClick={item.handler} cursor="pointer">
                    <NavLink to={item.route}>
                      <ListIcon margin={0} as={item.icon} fontSize="22px" />
                    </NavLink>
                  </ListItem>
                </PopoverTrigger>
                {enablePopover && (
                  <PopoverContent>
                    <PopoverArrow />
                    <PopoverBody>{item.name}</PopoverBody>
                  </PopoverContent>
                )}
              </Popover>
            );
          })}
        {divider && <Divider borderColor={iconColor} opacity={0.2} />}
        {bottomIcons &&
          bottomIcons.map((icon) => (
            <Popover key={icon.name} trigger="hover" placement="right">
              <PopoverTrigger>
                <ListItem onClick={icon.handler} cursor="pointer">
                  {renderLink(icon)}
                </ListItem>
              </PopoverTrigger>
              {enablePopover && (
                <PopoverContent background={popOverBackgroundColor}>
                  <PopoverArrow />
                  <PopoverBody>{icon.name}</PopoverBody>
                </PopoverContent>
              )}
            </Popover>
          ))}
      </Stack>
    </List>
  );
};

export default MenuSidebar;
