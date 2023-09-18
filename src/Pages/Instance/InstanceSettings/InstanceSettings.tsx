import React, { FC } from 'react';
import './InstanceSettings.scss'
import { useGetSingleInstance } from '../../../API/Hooks/Instances';
import { Instances } from '../../../API/Model/Instances.model';
import { Box, Divider, Grid, GridItem, Heading } from '@chakra-ui/react';
import DangerZone from '../../../Components/DangerZone/DangerZone';
import { useActiveInstanceStore } from '../../../States/instancesStore';


interface InstanceSettingsProps {}

const InstanceSettings: FC<InstanceSettingsProps> = () => {
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const instance: Instances | undefined = useGetSingleInstance(activeInstance.id);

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
