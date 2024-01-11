import React, { FC} from 'react';
import './BugInfo.scss'
import { Box, Spinner, TabPanels} from '@chakra-ui/react';
import { Tabs, TabList, Tab } from '@chakra-ui/react'
import BugDetails from './BugDetails/BugDetails';
import { useParams} from 'react-router-dom';
import BugAI from './BugDetails/BugAI/BugAI';
import { Bug } from '../../../../../API/Model/Bugs.model';
import { useGetSingleBug } from '../../../../../API/Hooks/Bugs';

interface BugInfoProps {
  bug: Bug | undefined;
}

const BugInfo: FC<BugInfoProps> = ({bug}) => {

  return(
    <>
      {bug ? (
        <Box>
          <Tabs>
            <TabList backgroundColor={'white'}>
            </TabList>
            <TabPanels pb={{base: '45px'}}>
              {bug && (
                <BugDetails bug={bug} />
              )}
            </TabPanels>
          </Tabs>
        </Box>
      ):(
        <Spinner />
      )}
    </>
  )
};

export default BugInfo;
