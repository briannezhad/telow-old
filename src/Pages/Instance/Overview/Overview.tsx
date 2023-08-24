import React, { FC } from 'react';
import './Overview.scss'
import { Box } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';

interface OverviewProps {}

const Overview: FC<OverviewProps> = () => {
  const {id} = useParams()

  return (
    <Box>
      Entity {id}
    </Box>
  )
};

export default Overview;
