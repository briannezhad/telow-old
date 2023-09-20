import React, { FC, useEffect } from 'react';
import { Authorizer, useAuthorizer } from '@authorizerdev/authorizer-react';
import { Box, Flex, Image } from '@chakra-ui/react';
import './Auth.scss'
import Logo from '../../assets/images/telow-logo.svg'

interface AuthProps {}

const Auth: FC<AuthProps> = () => {
   document.title = "Login / Sign-Up | Telow"

   return (
      <div>
         <Box maxW='sm' overflow='hidden' margin={'auto'} marginTop={'10%'}>
            <Flex justifyContent={'center'}>
               <Image maxWidth={'220px'} src={Logo} mb={'25px'} />
            </Flex>
            <Box p='6' borderWidth='1px' borderRadius='lg'>
               <Authorizer />
            </Box>
         </Box>
      </div>
   )
}

export default Auth;
