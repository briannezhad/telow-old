import React, { FC } from 'react';
import Header from '../../Shared/Header/Header';
import { Grid, GridItem } from '@chakra-ui/react';


interface SettingsProps {}

const Settings: FC<SettingsProps> = () => {

  return (
    <div>
        <Header title="Settings | Telow" />
        <Grid templateColumns='repeat(6, 1fr)' gap={15}>
          <GridItem colSpan={{base: 6, md: 6}} as={'main'} 
              p={'40px'}>
              Settings
          </GridItem>
        </Grid>
    </div>
  )
};

export default Settings;
