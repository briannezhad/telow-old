import React, { FC } from 'react';
import './Instance.scss'
import Header from '../../Shared/Header/Header';
import {Route, Routes, useParams} from 'react-router-dom';
import { Grid, GridItem } from '@chakra-ui/react';
import {GrOverview} from 'react-icons/gr'
import {LiaBugSolid} from 'react-icons/lia'
import{PiGear} from 'react-icons/pi'
import MenuSidebar from '../../Components/Sidebar/MenuSidebar';
import Bugs from './Bugs/Bugs';
import InstanceSettings from './InstanceSettings/InstanceSettings';
import Overview from './Overview/Overview';

interface InstanceProps {}

const Instance: FC<InstanceProps> = () => {

  const {id} = useParams()

  const menu = [
    {name: 'Overview', icon: GrOverview, route: `/instance/${id}`},
    {name: 'Bugs', icon: LiaBugSolid, route: 'bugs'},
    {name: 'Settings', icon: PiGear, route: 'settings'}
  ]

  return (
    <div>
      <Header title="Instance | Telow" />
      <Grid templateColumns='repeat(6, 1fr)' gap={15}>
        <GridItem colSpan={{base: 6, md: 1}} as={'aside'} 
            bg={'#fff'} 
            minHeight={{md: '100vh'}} 
            borderRight={'1px solid #e8e8e8'}
            p={'30px'}>
            <MenuSidebar menuItems={menu} />
        </GridItem>
        <GridItem colSpan={{base: 6, md: 5}} as={'main'} 
            p={'40px'}>
              <Routes>
                <Route path="/" element={<Overview />}></Route>
                <Route path="/bugs" element={<Bugs />}></Route>
                <Route path="/settings" element={<InstanceSettings />}></Route>
              </Routes>
        </GridItem>
      </Grid>
    </div>
  )
}

export default Instance;
