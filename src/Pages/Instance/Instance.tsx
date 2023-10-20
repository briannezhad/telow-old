import React, { FC } from 'react';
import './Instance.scss'
import Header from '../../Shared/Header/Header';
import {Route, Routes} from 'react-router-dom';
import { Box, Grid, GridItem, Heading } from '@chakra-ui/react';
import {LiaBugSolid} from 'react-icons/lia'
import{PiGear} from 'react-icons/pi'
import MenuSidebar from '../../Components/MenuSidebar/MenuSidebar';
import Bugs from './Bugs/Bugs';
import { useGetSingleInstance } from '../../API/Hooks/Instances'
import InstanceSettings from './InstanceSettings/InstanceSettings';
import { Instances } from '../../API/Model/Instances.model';
import BugInfo from '../../Components/BugInfo/BugInfo';
import BugDetails from '../../Components/BugInfo/BugDetails/BugDetails';
import { useActiveInstanceStore } from '../../States/instancesStore';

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
    <div>
      <Header title={`${instance?.domain ? instance?.domain : "Instance"} | Telow`} />
      <Grid templateColumns='repeat(18, 1fr)'>
        <GridItem colSpan={{base: 18, md: 1}} 
            as={'aside'} 
            bg={'#fff'} 
            minHeight={{md: '100vh'}} 
            borderRight={'1px solid #e8e8e8'}
            py={'30px'}
            alignItems={{base: "left"}}
            borderWidth={{base: 1}} borderColor={'#e8e8e8'}
            px={{base: '30px', md: '0px'}}>
            <MenuSidebar menuItems={menu} notificationMenu={true}/>
        </GridItem>
        <GridItem colSpan={{base: 18, md: 17}} as={'main'}>
              <Box width={'100%'} px={'25px'} py={5} borderBottom={'solid 1px #e8e8e8'}>
                <Heading size={'md'}>
                  {instance?.domain ? instance?.domain : ""}
                </Heading>
              </Box>
              <Routes>
                <Route path="bugs" element={<Bugs />}>
                  <Route path={`item`} element={<BugInfo />}>
                    <Route path=':id' element={<BugDetails />} />
                  </Route>
                </Route>
                <Route path="/settings" element={<InstanceSettings />}></Route>
              </Routes>
        </GridItem>
      </Grid>
    </div>
  )
}

export default Instance;

