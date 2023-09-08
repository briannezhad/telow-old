import React, { FC } from 'react';
import './InstanceSettings.scss'
import { useGetSingleInstance } from '../../../API/Hooks/Instances';
import { Instances } from '../../../API/Model/Instances.model';
import { Box, Divider, Heading } from '@chakra-ui/react';
import DangerZone from '../../../Components/DangerZone/DangerZone';
import { useActiveInstanceStore } from '../../../States/instancesStore';


interface InstanceSettingsProps {}

const InstanceSettings: FC<InstanceSettingsProps> = () => {
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const instance: Instances | undefined = useGetSingleInstance(activeInstance.id);

  return (
    <Box>
      <Heading m={0} size={'md'}>
        Settings
      </Heading>
      <Divider borderColor={'blackAlpha.200'} my={5} />
      <DangerZone />
    </Box>
  )
}

export default InstanceSettings;
