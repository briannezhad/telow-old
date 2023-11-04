import React, { FC } from 'react';
import './Instance.scss'
import Header from '../../../Shared/Header/Header';
import {Outlet, Route, Routes} from 'react-router-dom';
import { Box, Grid, GridItem, Heading } from '@chakra-ui/react';
import {LiaBugSolid} from 'react-icons/lia'
import{PiGear} from 'react-icons/pi'
import MenuSidebar from '../../../Components/MenuSidebar/MenuSidebar';
import Bugs from './Bugs/Bugs';
import { useGetSingleInstance } from '../../../API/Hooks/Instances'
import InstanceSettings from './InstanceSettings/InstanceSettings';
import { Instances } from '../../../API/Model/Instances.model';
import BugInfo from './Bugs/BugInfo/BugInfo';
import BugDetails from './Bugs/BugInfo/BugDetails/BugDetails';
import { useActiveInstanceStore } from '../../../States/instancesStore';

interface InstanceProps {}

const Instance: FC<InstanceProps> = (props) => {
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const instance: Instances | undefined = useGetSingleInstance(activeInstance?.id);

  const menu = [
    {name: 'Bugs', icon: LiaBugSolid, route: `bugs`, handler: null},
    // {name: 'Subscription', icon: LiaFileInvoiceSolid, route: 'subscription'},
    {name: 'Settings', icon: PiGear, route: 'settings', handler: null}
  ]

  return (
    <Box height={'100%'}>
      <Grid templateColumns='repeat(24, 1fr)' height={'100%'}>
        <GridItem colSpan={{base: 24, md: 1}} 
            as={'aside'} 
            background={'white'}
            mt={3}
            borderRadius={'7px'}
            border={'1px solid #ccc;'}
            boxShadow={'md'}
            py={'30px'}
            height={'fit-content'}
            px={{base: '30px', md: '0px'}}>
            <Box className='InstanceMenu'>
              <MenuSidebar menuItems={menu} notificationMenu={false}/>
            </Box>
        </GridItem>
        <GridItem className='InstanceContainer' overflow={'hidden'} colSpan={{base: 24, md: 23}} as={'main'} m={3} background={'white'} boxShadow={'md'} borderRadius={'7px'} border={'1px solid #eeeeee;'}>
              <Box width={'100%'} px={'25px'} py={5} height={'5%'}>
                <Heading size={'md'}>
                  {instance?.domain ? instance?.domain : ""}
                </Heading>
              </Box>
              <Outlet />
        </GridItem>
      </Grid>
    </Box>
  )
}

export default Instance;

