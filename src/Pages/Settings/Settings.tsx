import React, { FC } from 'react';
import Header from '../../Shared/Header/Header';
import{Route, Routes, useLocation} from 'react-router-dom'
import { Box, Grid, GridItem, Heading, Text } from '@chakra-ui/react';
import Profile from './Profile/Profile';
import Advanced from './Advanced/Advanced';
import MenuSidebar from '../../Components/MenuSidebar/MenuSidebar';
import { BiUserCircle } from 'react-icons/bi';
import {GiSettingsKnobs} from 'react-icons/gi'
import Billing from './Billing/Billing';
import { BsCreditCard2Front } from 'react-icons/bs';

interface SettingsProps {}

const Settings: FC<SettingsProps> = () => {
  const location = useLocation()
  const menu = [
    {name: 'Profile', icon: BiUserCircle, route: `profile`, handler: () => {}, external: true },
    {name: 'Billing', icon: BsCreditCard2Front, route: 'billing', handler: () => {}, external: true },
    {name: 'Advanced', icon: GiSettingsKnobs, route: 'advanced', handler: () => {}, external: true }
  ]

  return (
    <div>
        <Header title="Settings | Telow" />
        <Grid templateColumns='repeat(18, 1fr)'>
        <GridItem colSpan={{base: 18, md: 1}} as={'aside'} 
            bg={'#fff'} 
            minHeight={{md: '100vh'}} 
            borderRight={'1px solid #e8e8e8'}
            borderWidth={{base: 1}} borderColor={'#e8e8e8'}
            p={'30px'}>
            <MenuSidebar menuItems={menu} divider={false} />
        </GridItem>
        <GridItem colSpan={{base: 18, md: 17}} as={'main'}>
                <Box width={'100%'} px={'25px'} py={5}>
                  <Heading size={'md'}>
                    {location.pathname === `/settings` && (
                      <Text>Profile</Text>
                    )}
                    {menu.map((i)=>{
                      if(location.pathname === `/settings/${i.route}`){
                        return (
                          <Text key={i.name}>{i.name}</Text>
                        )
                      }else{
                        return <Box key={i.route}></Box>
                      }
                    })}
                  </Heading>
                </Box>
                <Routes>
                  <Route path="/" element={<Profile />}></Route>
                  <Route index={true} path="/profile" element={<Profile />}></Route>
                  <Route path="/billing" element={<Billing />}></Route>
                  <Route path="/advanced" element={<Advanced />}></Route>
                </Routes>
          </GridItem>
        </Grid>
    </div>
  )
};

export default Settings;
