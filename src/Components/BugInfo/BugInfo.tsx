import React, { FC, useState } from 'react';
import './BugInfo.scss'
import { Bug } from '../../API/Model/Bugs.model';
import { Box } from '@chakra-ui/react';

interface BugInfoProps {
  bug?: Bug
}

const BugInfo: FC<BugInfoProps> = (props) => {
  const [bug, setBug] = useState(props.bug)

  return(
    <Box padding={'35px'}>
      {props.bug?.message}
    </Box>
  )
};

export default BugInfo;
