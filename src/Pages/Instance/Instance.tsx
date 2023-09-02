import React, { FC } from 'react';
import './Instance.scss'
import Header from '../../Shared/Header/Header';
import {Route, Routes, useParams, useLocation} from 'react-router-dom';
import { Grid, GridItem, Heading } from '@chakra-ui/react';
import {LiaBugSolid} from 'react-icons/lia'
import{PiGear} from 'react-icons/pi'
import MenuSidebar from '../../Components/MenuSidebar/MenuSidebar';
import Bugs from './Bugs/Bugs';
import { useGetSingleInstance } from '../../API/Hooks/Instances'
import InstanceSettings from './InstanceSettings/InstanceSettings';
import { Instances } from '../../API/Model/Instances.model';

interface InstanceProps {}

const Instance: FC<InstanceProps> = (props) => {
  const {id} = useParams()
  const instance: Instances | undefined = useGetSingleInstance(id!);
  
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
              <Heading mb={4} size={'md'}>
                {instance?.domain ? instance?.domain : ""}
              </Heading>
              <Routes>
                <Route path="/" element={<Bugs/>}></Route>
                <Route path="/settings" element={<InstanceSettings />}></Route>
              </Routes>
        </GridItem>
      </Grid>
    </div>
  )
}

export default Instance;
function useGetSingleInstances(): Instances | undefined {
  throw new Error('Function not implemented.');
}

