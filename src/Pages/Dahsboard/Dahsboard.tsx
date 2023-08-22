import React, { FC } from 'react';
import './Dahsboard.scss'
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { Button } from '@chakra-ui/react';
import Header from '../../Shared/Header/Header';

interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   const { user, setUser, setToken, authorizerRef } = useAuthorizer()

   function logout(event: any): void {
      authorizerRef.logout()
      setUser(null)
      setToken(null)
   }

   return (
      <div>
         <Header />
         <Button onClick={logout}>Logout</Button>
      </div>
   )
};

export default Dahsboard;


