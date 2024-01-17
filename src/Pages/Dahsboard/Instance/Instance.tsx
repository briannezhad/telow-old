import React, { FC } from 'react';
import './Instance.scss'
import Header from '../../../Shared/Header/Header';
import {Outlet, Route, Routes} from 'react-router-dom';
import { Box, Card, CardBody, Grid, GridItem, Heading, Spinner, Text } from '@chakra-ui/react';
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
import Stats from './Stats/Stats';
import { Bug } from '../../../API/Model/Bugs.model';
import Screenshot from '../InstanceCards/Screenshot/Screenshot';

interface InstanceProps {
  
}

const Instance: FC<InstanceProps> = (props) => {
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const instance: Instances | undefined = useGetSingleInstance(activeInstance?.id);

  const menu = [
    {name: 'Bugs', icon: LiaBugSolid, route: `bugs`, handler: () => {}, external: true },
    {name: 'Settings', icon: PiGear, route: 'settings', handler: () => {}, external: true }
  ]

  return (
    <Box >
      <Grid templateColumns='repeat(24, 1fr)'>
        {activeInstance ? (
          <>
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
                  <MenuSidebar menuItems={menu} divider={false} notificationMenu={false}/>
                </Box>
            </GridItem>
            <GridItem className='InstanceContainer' overflow={'hidden'} colSpan={{base: 24, md: 23}} as={'main'} m={3}>
                <Stats bugs={instance?.reports as unknown as Bug[]} />
                <Outlet />
            </GridItem>
          </>
        ):(
          <Spinner />
        )}
      </Grid>
    </Box>
  )
}

export default Instance;

