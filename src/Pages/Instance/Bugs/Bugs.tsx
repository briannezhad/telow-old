import React, { FC } from 'react';
import './Bugs.scss'
import { Box, Divider, Heading } from '@chakra-ui/react';

interface BugsProps {}

const Bugs: FC<BugsProps> = () => {

  return (
    <Box>
      <Heading m={0} size={'md'}>
        Bugs
      </Heading>
      <Divider borderColor={'blackAlpha.200'} my={5} />
    </Box>
  )
};

export default Bugs;
