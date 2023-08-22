import React, { FC } from 'react';
import './Dahsboard.scss'
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { Button } from '@chakra-ui/react';
import Header from '../../Shared/Header/Header';

interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   return (
      <div>
         <Header />
       
      </div>
   )
};

export default Dahsboard;


