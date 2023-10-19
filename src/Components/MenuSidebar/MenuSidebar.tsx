import React, { FC, useEffect, useState } from 'react';
import './MenuSidebar.scss';
import { Avatar, AvatarBadge, Drawer, DrawerContent, DrawerOverlay, List, ListIcon, ListItem, Popover, PopoverArrow, PopoverBody, PopoverCloseButton, PopoverContent, PopoverHeader, PopoverTrigger, useDisclosure, useToast } from '@chakra-ui/react';
import { NavLink } from 'react-router-dom';
import { IoIosNotificationsOutline } from 'react-icons/io';
import Notifications from '../Notifications/Notifications';
import { HeadlessService, FetchResult, ISession, } from '@novu/headless';
import { useAuthorizer } from '@authorizerdev/authorizer-react';

interface MenuSidebarProps {
  notificationMenu?: boolean,
  menuItems: {name: string, icon: any, route: string, handler: any}[]
}

const MenuSidebar: FC<MenuSidebarProps> = (props) => {
  const [unseenCount, setUnseenCount] = useState<number>()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { user } = useAuthorizer()
  const toast = useToast()

  const notificationHandler = () => {
    isOpen ? onClose() : onOpen()
  }

  const headlessService = new HeadlessService({
    applicationIdentifier: process.env.REACT_APP_NOVU_IDENTIFIER as string,
    subscriberId: user?.id,
    backendUrl: 'https://api-notifications.telow.com',
    socketUrl: 'https://ws-notifications.telow.com'
  });

  useEffect(()=>{
    headlessService.initializeSession({
      listener: (res: FetchResult<ISession>) => {},
      onSuccess: (session: ISession) => {
        if(session){
          // Fetch First Unseen
          headlessService.fetchUnseenCount({
            listener: (result: FetchResult<{ count: number }>) => {},
            onSuccess: (data: { count: number }) => {
              setUnseenCount(data.count)
            }
          });
          // Update Unseen Number Real-Time
          headlessService.listenUnseenCountChange({
            listener: (unseenCount: number) => {
              setUnseenCount(unseenCount)
            },
          });
        }
      },
      onError: (error) => {
        console.error(error);
        toast({
          title: 'Notifications',
          description: error as string,
          status: 'error',
          duration: 9000,
          isClosable: true,
       })
      },
    });
  }, [])


  return (
    <List spacing={6} textAlign={'center'}>
      {props.notificationMenu && 
      <Popover trigger={'hover'} placement={'right'} >
        <ListItem onClick={notificationHandler} cursor={'pointer'}>
          <PopoverTrigger>
            <NavLink to='#'>
              <Avatar size={'sm'} icon={<IoIosNotificationsOutline fontSize='1.25rem' />} backgroundColor={'#000'}>
                  <AvatarBadge p={2} boxSize="1.75em" bg="red.500">{unseenCount}</AvatarBadge>
              </Avatar>
            </NavLink>
          </PopoverTrigger>
          <PopoverContent maxWidth={'150px'}>
            <PopoverArrow />
            <PopoverBody>Notifications</PopoverBody>
          </PopoverContent>
          <Drawer placement={'left'} onClose={onClose} isOpen={isOpen} size={'sm'}>
            <DrawerOverlay />
            <DrawerContent>
                <Notifications />
            </DrawerContent>
          </Drawer>
        </ListItem>
      </Popover>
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
    </List>
  )
};

export default MenuSidebar;
