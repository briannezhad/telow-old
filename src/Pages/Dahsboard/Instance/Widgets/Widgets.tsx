import React, { FC } from 'react';
import { Box } from '@chakra-ui/react';
import { Instances } from '../../../../API/Model/InstancesModel';
import GAConnectWidget from './Connects/GA';

interface WidgetsProps {
  instance: Instances;
}

const Widgets: FC<WidgetsProps> = () => {
  return (
    <Box p={5}>
      <GAConnectWidget />
    </Box>
  );
};

export default Widgets;
