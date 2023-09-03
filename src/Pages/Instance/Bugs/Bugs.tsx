import React, { FC, useRef } from 'react';
import './Bugs.scss'
import { Bug } from "../../../API/Model/Bugs.model"
import { Box, Button, Card, CardBody, Code, Flex, Grid, Heading, Table, TableContainer, Tbody, Td, Th, Thead, Tr, GridItem, AvatarGroup, Divider, Stat, StatGroup, StatLabel, StatNumber } from '@chakra-ui/react';
import { useGetInstanceBugs } from '../../../API/Hooks/Bugs';
import { useParams } from 'react-router-dom';
import { MdReplay } from 'react-icons/md';
import { GiArtificialIntelligence } from 'react-icons/gi';
import LanguageIcons, {LanguageColor} from '../../../Components/LanguageIcons/LanguageIcons';
import _ from 'lodash';
import moment from 'moment';
import HistoryChart from '../../../Components/HistoryChart/HistoryChart';
import { Rnd } from 'react-rnd';

interface BugsProps {}

const Bugs: FC<BugsProps> = (props) => {
  const params = useParams()
  const bugs: Bug[] | undefined = useGetInstanceBugs(useParams() ? params.id : '');


  return (
    <Box>
      
      <Grid templateColumns='repeat(12, 1fr)' gap={5} p={'15px'} px={5} py={10} background={'#f6f6f6'}>
        {bugs?.length != 0 && (
          <GridItem colSpan={4}>
            <HistoryChart data={bugs} />
          </GridItem>
        )}
      </Grid>
      {bugs?.length != 0 ? (
        <Box p={5}>
          <TableContainer>
          <Table size='sm'>
            <Thead>
              <Tr>
                <Th></Th>
                <Th></Th>
                <Th>Bug</Th>
                <Th>URL</Th>
                <Th></Th>
              </Tr>
            </Thead>
            <Tbody>
              {bugs?.map((bug)=>{
                return (
                  <Tr key={bug.id}>
                    <Td width={'30px'}>
                      <LanguageIcons iconSize='xs' language={bug.language} />
                    </Td>
                    <Td>
                      {moment(bug.created_at).format('MMM Do, YYYY @ h:mm:ss a')}
                    </Td>
                    <Td>
                      <Flex>
                        <Box fontSize={'11px'} border={'1px solid #ccc'} px={2} marginRight={3} borderRadius={5}>{bug.type}</Box>
                        <Code>{bug.message}</Code>
                      </Flex>
                    </Td>
                    <Td fontSize={'12px'}>{bug.URL}s</Td>
                    <Td>
                    <Flex gap={2}>
                      <Button  size='xs' backgroundColor={'white'} border={'1px solid #ccc'}><GiArtificialIntelligence /></Button>
                      <Button size='xs'><MdReplay /></Button>
                    </Flex>
                    </Td>
                  </Tr>
                )
              })}
            </Tbody>
          </Table>
        </TableContainer> 
        </Box>
      ):(
        <>No Bugs</>
      )}
    </Box>
  )
};

export default Bugs;
