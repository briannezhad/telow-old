import './Notifications.scss'
import { ChevronDownIcon } from '@chakra-ui/icons';
import { Menu, MenuButton, Button, Avatar, MenuList, MenuItem, Box, OrderedList } from '@chakra-ui/react';
import React, { FC } from 'react';
import { BsBell } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import NotificationItem from './NotificationItem/NotificationItem';


interface NotificationsProps {}

const Notifications: FC<NotificationsProps> = () => {

  return(
    <>
      {/* <Box background={'white'}>
        Notification Filters
      </Box> */}
      <OrderedList listStyleType={'none'} margin={0}>
        <NotificationItem active={true} />
        <NotificationItem />
        <NotificationItem />
        <NotificationItem />
        <NotificationItem />
        <NotificationItem />
        <NotificationItem />
        <NotificationItem />
        <NotificationItem />
        <NotificationItem />
        <NotificationItem />
        
      </OrderedList>
    </>
  )
}

export default Notifications;
