import React, { FC } from 'react';
import { AuthWrapper } from './Auth.styled';
import { Authorizer } from '@authorizerdev/authorizer-react';

interface AuthProps {}

const Auth: FC<AuthProps> = () => (
 <AuthWrapper>
    <Authorizer />
 </AuthWrapper>
);

export default Auth;
