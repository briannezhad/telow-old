import React, { FC } from 'react';
import { AuthWrapper } from './Auth.styled';
import { Authorizer } from '@authorizerdev/authorizer-react';
import { Box } from '@chakra-ui/react';

interface AuthProps {}

const Auth: FC<AuthProps> = () => (
 <AuthWrapper>
   <Box maxW='sm' borderWidth='1px' borderRadius='lg' overflow='hidden' margin={'auto'} marginTop={'10%'}>
      <Box p='6'>
         <Authorizer />
      </Box>
   </Box>
 </AuthWrapper>
);

export default Auth;
