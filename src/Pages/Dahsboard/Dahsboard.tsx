import React, { FC } from 'react';
import { DahsboardWrapper } from './Dahsboard.styled';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { Button } from '@chakra-ui/react';

interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   const { user, setUser, setToken, authorizerRef } = useAuthorizer()

   function logout(event: any): void {
      authorizerRef.logout()
      setUser(null)
      setToken(null)
   }

   return (
      <DahsboardWrapper>
         {user ? (
           <p>{user.email}</p>
         ):(
            <h1>No User</h1>
         )}
         <Button onClick={logout}>Logout</Button>
      </DahsboardWrapper>
   )
};

export default Dahsboard;


