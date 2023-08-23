import React, { FC } from 'react';
import { Flex, Heading, Spacer, Avatar, Menu, MenuList, MenuItem, MenuButton, Button, Text, Box  } from '@chakra-ui/react';
import { ChevronDownIcon } from '@chakra-ui/icons';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import './Header.scss'
import { Link, useNavigate} from 'react-router-dom';

interface HeaderProps {
    title: string;
}

const Header: FC<HeaderProps> = (props) => {
        document.title = props.title
    const route = useNavigate();

    const {user, setUser, setToken, authorizerRef } = useAuthorizer()

    function logout(event: any): void {
       authorizerRef.logout()
       setUser(null)
       setToken(null)
       route('/')
    }

    return (
        <Flex as={"nav"} className='navigation' px={3}>
            <Link to="/">
                <Heading className='logo'>
                    /Telow
                </Heading>
            </Link>
            <Spacer />
            {user ? (
                <>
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
                </>
            ):(
                <Text>No User</Text>
            )}
        </Flex>
    )
};


export default Header;
