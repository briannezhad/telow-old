import React, { FC } from 'react';
import './InstanceSettings.scss'
import { useGetSingleInstance } from '../../../API/Hooks/Instances';
import { Instances } from '../../../API/Model/Instances.model';
import { Box, Divider, Heading } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import DangerZone from '../../../Components/DangerZone/DangerZone';


interface InstanceSettingsProps {}

const InstanceSettings: FC<InstanceSettingsProps> = () => {
  const {id} = useParams()
  const instance: Instances | undefined = useGetSingleInstance(id as string);
  console.log(instance)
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
