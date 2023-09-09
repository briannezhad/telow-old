import React, { FC, useEffect, useState} from 'react';
import './BugInfo.scss'
import { Bug } from '../../API/Model/Bugs.model';
import { Box, Spinner, TabPanels} from '@chakra-ui/react';
import { Tabs, TabList, Tab } from '@chakra-ui/react'
import BugDetails from './BugDetails/BugDetails';
import { useParams, useLocation, Route, Routes } from 'react-router-dom';
import { useGetSingleBug } from '../../API/Hooks/Bugs';

interface BugInfoProps {}

const BugInfo: FC<BugInfoProps> = () => {
  const params = useParams()
  const bug:  Bug | undefined = useGetSingleBug(Number(params.id));
  console.log(process.env.REACT_APP_OPENAI_SECRET_KEY)
  return(
    <>
      {bug ? (
        <Box>
          <Tabs>
            <TabList>
              <Tab>Details</Tab>

            </TabList>
            <TabPanels>
              <BugDetails bug={bug} />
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
