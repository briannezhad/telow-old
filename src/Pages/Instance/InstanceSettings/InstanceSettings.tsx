import React, { FC } from 'react';
import './InstanceSettings.scss'
import { Box, Grid, GridItem } from '@chakra-ui/react';
import DangerZone from '../../../Components/DangerZone/DangerZone';


interface InstanceSettingsProps {}

const InstanceSettings: FC<InstanceSettingsProps> = () => {
  return (
    <Box px={'25px'}>
      <Grid templateColumns='repeat(12, 1fr)'>
        <GridItem colSpan={{base: 12, md: 6}} mt={6}>
          <DangerZone />
        </GridItem>
      </Grid>
    </Box>
  )
}

export default InstanceSettings;
