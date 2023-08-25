import React, { FC } from 'react';
import './Overview.scss'
import { Box, Divider, Heading } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { useGetSingleInstance } from '../../../API/Hooks/Instances';
import { Instances } from '../../../API/Model/Instances.model';

interface OverviewProps {}

const Overview: FC<OverviewProps> = () => {
  const {id} = useParams()
  const instance: Instances | undefined = useGetSingleInstance(id as string);
  console.log(instance)
  return (
    <Box>
      <Heading m={0} size={'md'}>
        {instance?.domain}
      </Heading>
      <Divider borderColor={'blackAlpha.200'} my={5} />
    </Box>
  )
};

export default Overview;
