import React, { FC, useEffect, useState} from 'react';
import './BugInfo.scss'
import { Bug } from '../../API/Model/Bugs.model';
import { Box, Spinner, TabPanels} from '@chakra-ui/react';
import { Tabs, TabList, Tab } from '@chakra-ui/react'
import BugDetails from './BugDetails/BugDetails';
import { useParams, useLocation, Route, Routes } from 'react-router-dom';
import { useGetSingleInstance } from '../../API/Hooks/Instances';
import { useGetSingleBug } from '../../API/Hooks/Bugs';
import BugAI from './BugAI/BugAI';

interface BugInfoProps {}

const BugInfo: FC<BugInfoProps> = () => {
  const params = useParams()
  const bug:  Bug | undefined = useGetSingleBug(Number(params.id));

  return(
    <>
      {bug ? (
        <Box>
          <Tabs>
            <TabList>
              <Tab>Details</Tab>
              <Tab>AI</Tab>
            </TabList>
            <TabPanels>
              <BugDetails bug={bug} />
              <BugAI />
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
