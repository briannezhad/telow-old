import React, { FC } from 'react';
import Header from '../../../Shared/Header/Header';
import './Bugs.scss'
import { Grid, GridItem } from '@chakra-ui/react';
import MenuSidebar from '../../../Components/Sidebar/MenuSidebar';
import { GrOverview } from 'react-icons/gr';
import { LiaBugSolid } from 'react-icons/lia';
import { PiGear } from 'react-icons/pi';


interface BugsProps {}

const Bugs: FC<BugsProps> = () => {
  const menu = [
    {name: 'Overview', icon: GrOverview, route: '/instance'},
    {name: 'Bugs', icon: LiaBugSolid, route: 'bugs'},
    {name: 'Settings', icon: PiGear, route: 'settings'}
  ]
  
  return (
    <div>
      Bugs
    </div>
  )
};

export default Bugs;
