import React, { FC } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';

interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   return (
      <div>
         <Header title="Dashboard | Telow" />
         Dashboard
      </div>
   )
};

export default Dahsboard;


