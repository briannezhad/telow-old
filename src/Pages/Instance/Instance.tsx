import React, { FC } from 'react';
import './Instance.scss'
import Header from '../../Shared/Header/Header';
import {Route, Routes, useParams, useLocation} from 'react-router-dom';
import { Grid, GridItem } from '@chakra-ui/react';
import {LiaBugSolid} from 'react-icons/lia'
import{PiGear} from 'react-icons/pi'
import MenuSidebar from '../../Components/MenuSidebar/MenuSidebar';
import Bugs from './Bugs/Bugs';
import InstanceSettings from './InstanceSettings/InstanceSettings';

interface InstanceProps {}

const Instance: FC<InstanceProps> = (props) => {
  const {id} = useParams()
  const location = useLocation()
  const { instance } = location.state

  const menu = [
    {name: 'Bugs', icon: LiaBugSolid, route: `/instance/${id}`},
    {name: 'Settings', icon: PiGear, route: 'settings'}
  ]

  return (
    <div>
      <Header title="Instance | Telow" />
      <Grid templateColumns='repeat(12, 1fr)' gap={15}>
        <GridItem colSpan={{base: 12, md: 1}} maxWidth={'80px'} as={'aside'} 
            bg={'#fff'} 
            minHeight={{md: '100vh'}} 
            borderRight={'1px solid #e8e8e8'}
            p={'30px'}>
            <MenuSidebar menuItems={menu} />
        </GridItem>
        <GridItem colSpan={{base: 12, md: 11}} as={'main'} 
            p={'40px'}>
              <Routes>
                <Route path="/" element={<Bugs instance={instance} />}></Route>
                <Route path="/settings" element={<InstanceSettings />}></Route>
              </Routes>
        </GridItem>
      </Grid>
    </div>
  )
}

export default Instance;
