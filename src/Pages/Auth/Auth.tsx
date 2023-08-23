import React, { FC } from 'react';
import { Authorizer } from '@authorizerdev/authorizer-react';
import { Box } from '@chakra-ui/react';
import './Auth.scss'

interface AuthProps {}

const Auth: FC<AuthProps> = () => {
   document.title = "Login / Sign-Up | Telow"
   return (
      <div>
         <Box maxW='sm' borderWidth='1px' borderRadius='lg' overflow='hidden' margin={'auto'} marginTop={'10%'}>
            <Box p='6'>
               <Authorizer />
            </Box>
         </Box>
      </div>
   )
}

export default Auth;
