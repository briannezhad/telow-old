import React, { FC } from 'react';
import { Flex, Image, Spacer, Avatar, Menu, MenuList, MenuItem, MenuButton, Button, Text, Box, List  } from '@chakra-ui/react';
import { ChevronDownIcon } from '@chakra-ui/icons';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { Link, useNavigate} from 'react-router-dom';
import './Nav.scss'
import Logo from '../../assets/images/telow-logo.svg'
import MenuItemNotification from '../Notifications/MenuItemNotification/MenuItemNotification';

interface NavProps {}

const Nav: FC<NavProps> = () => {

  const route = useNavigate();

  const {user, setUser, setToken, authorizerRef } = useAuthorizer()

  function logout(event: any): void {
     authorizerRef.logout()
     setUser(null)
     setToken(null)
     route('/')

  }
  

  return(
    <Flex as={"nav"} className='navigation' px={3} py={1}>
        <Link to="/">
            <Image maxWidth={'120px'} src={Logo} />
        </Link>
        <Spacer />
        <List visibility={{base: 'visible', md: 'hidden'}}>
            <MenuItemNotification />
        </List>
        {user ? (
            <Box>
                <Menu>
                    <MenuButton as={Button} rightIcon={<ChevronDownIcon />} className='user-menu'>
                        <Box alignItems={'center'} display={'flex'}>
                            <Avatar size={'xs'} marginRight={3} name={`${user.given_name} ${user.family_name}`} src={user.picture ? user.picture : ''}/>
                            <Text fontSize={'small'}>
                                {user.given_name} {user.family_name}
                            </Text>
                        </Box>
                    </MenuButton>
                    <MenuList>
                        <Link to={'/settings'}><MenuItem>Settings</MenuItem></Link>
                        <MenuItem onClick={logout}>Logout</MenuItem>
                    </MenuList>
                </Menu>
            </Box>
            
        ):(
            <Text>No User</Text>
        )}
        
    </Flex>
  )
};

export default Nav;
