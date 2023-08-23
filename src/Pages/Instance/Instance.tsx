import React, { FC } from 'react';
import './Instance.scss'
import Header from '../../Shared/Header/Header';
import { Grid, GridItem } from '@chakra-ui/react';
import Sidebar from '../../Components/Sidebar/Sidebar';

interface InstanceProps {}

const Instance: FC<InstanceProps> = () => {
  return (
    <div>
      <Header title="Instance | Telow" />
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
              Site
        </GridItem>
      </Grid>
    </div>
  )
}

export default Instance;
