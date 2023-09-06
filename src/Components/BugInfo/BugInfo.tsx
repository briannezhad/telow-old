import React, { FC, useEffect, useState} from 'react';
import './BugInfo.scss'
import { Bug } from '../../API/Model/Bugs.model';
import { Box} from '@chakra-ui/react';
import { Tabs, TabList, Tab } from '@chakra-ui/react'
import BugDetails from './BugDetails/BugDetails';
import { useParams, useLocation, Route, Routes } from 'react-router-dom';
import { useGetSingleInstance } from '../../API/Hooks/Instances';
import { useGetSingleBug } from '../../API/Hooks/Bugs';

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
            <BugDetails bug={bug} />
          </Tabs>
        </Box>
      ):(
        <>Select a Bug.</>
      )}
    </>
  )
};

export default BugInfo;
