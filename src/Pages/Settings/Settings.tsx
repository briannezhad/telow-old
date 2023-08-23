import React, { FC } from 'react';
import Header from '../../Shared/Header/Header';
import { Grid, GridItem } from '@chakra-ui/react';
import Sidebar from '../../Components/Sidebar/Sidebar';


interface SettingsProps {}

const Settings: FC<SettingsProps> = () => {

  return (
    <div>
        <Header title="Settings | Telow" />
        <Grid templateColumns='repeat(6, 1fr)' gap={15}>
          <GridItem colSpan={{base: 6, md: 1}} as={'aside'} 
              bg={'#fff'} 
              minHeight={{md: '100vh'}} 
              borderRight={'1px solid #e8e8e8'}
              p={'30px'}>
              <Sidebar />
          </GridItem>
          <GridItem colSpan={{base: 6, md: 5}} as={'main'} 
              p={'40px'}>
              Settings
          </GridItem>
        </Grid>
    </div>
  )
};

export default Settings;
