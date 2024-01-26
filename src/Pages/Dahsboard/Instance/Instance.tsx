import React, { FC } from 'react';
import './Instance.scss'
import Header from '../../../Shared/Header/Header';
import {Outlet, Route, Routes} from 'react-router-dom';
import { Box, Card, CardBody, Grid, GridItem, Heading, Spinner, Text } from '@chakra-ui/react';
import{PiGear} from 'react-icons/pi'
import MenuSidebar from '../../../Components/MenuSidebar/MenuSidebar';
import { useGetSingleInstance } from '../../../Apollo/Hooks/Instances'
import { Instances } from '../../../Apollo/Model/Instances.model';
import { useActiveInstanceStore } from '../../../States/instancesStore';
import { PiBrainThin } from "react-icons/pi";


interface InstanceProps {
  
}

const Instance: FC<InstanceProps> = (props) => {
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const instance: Instances | undefined = useGetSingleInstance(activeInstance?.id);

  const menu = [
    {name: 'Chat', icon: PiBrainThin, route: `chat`, handler: () => {}, external: true },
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

