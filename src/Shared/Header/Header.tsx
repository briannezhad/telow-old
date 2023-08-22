import React, { FC } from 'react';
import './Header.scss'
import { Flex, Heading, Spacer, Avatar, Menu, MenuList, MenuItem, MenuButton, Button, Text, Box  } from '@chakra-ui/react';
import { ChevronDownIcon } from '@chakra-ui/icons';
import { useAuthorizer } from '@authorizerdev/authorizer-react';

interface HeaderProps {}

const Header: FC<HeaderProps> = () => {
    const {user, setUser, setToken, authorizerRef } = useAuthorizer()

    function logout(event: any): void {
       authorizerRef.logout()
       setUser(null)
       setToken(null)
    }

    return (
        <Flex as={"nav"} sx={navigationStyle}>
            <Heading as={'h1'} color={'white'}>
                Telow
            </Heading>
            <Spacer />
            {user ? (
                <>
                    <Menu>
                        <MenuButton as={Button} rightIcon={<ChevronDownIcon />} sx={userButtonStyles}>
                            <Box alignItems={'center'} display={'flex'}>
                                <Avatar size={'sm'} marginRight={3} name={`${user.given_name} ${user.family_name}`} src={user.picture ? user.picture : ''}/>
                                <Text>
                                    {user.given_name} {user.family_name}
                                </Text>
                            </Box>
                        </MenuButton>
                        <MenuList>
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

/**
 * Styles
 */

const navigationStyle: any = {
    py: 1,
    px: 3,
    bg: '#000',
    alignItems: 'center'
}

const userButtonStyles: any  = {
    alignItems: 'center',
    bg: 'none',
    color: 'white',
    ':hover': {
        bg: '#000'
    },
    ':active' : {
        bg: '#000'
    }
}

export default Header;
