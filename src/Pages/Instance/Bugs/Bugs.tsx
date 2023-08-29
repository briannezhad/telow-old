import React, { FC } from 'react';
import './Bugs.scss'
import { Bug } from "../../../API/Model/Bugs.model"
import { Avatar, Text, Box, Button, Card, CardBody, Code, Divider, Flex, Grid, Heading, Stat, StatGroup, StatLabel, StatNumber, Table, TableContainer, Tbody, Td, Tfoot, Th, Thead, Tr, GridItem } from '@chakra-ui/react';
import { useGetInstanceBugs } from '../../../API/Hooks/Bugs';
import { useParams } from 'react-router-dom';
import { MdReplay } from 'react-icons/md';
import { GiArtificialIntelligence } from 'react-icons/gi';
import LanguageIcons, {LanguageColor} from '../../../Components/LanguageIcons/LanguageIcons';
import _ from 'lodash';

interface BugsProps {}

const Bugs: FC<BugsProps> = () => {
  const params = useParams()
  const bugs: Bug[] | undefined = useGetInstanceBugs(useParams() ? params.id : '');

  const groupLanguages: any = _.groupBy(bugs, (x)=>{
    return x.language
  })
  
  const bugLanguagesFound = _.orderBy(Object.keys(groupLanguages).map(key=>{
    return {
      language: key,
      bugs: groupLanguages[key],
      count: groupLanguages[key].length
    }
  }), 'count', ['desc', 'asc'])
  

  return (
    <Box>
      <Heading m={0} size={'md'}>
        Bugs ({bugs?.length})
      </Heading>
      <Grid templateColumns='repeat(12, 1fr)' gap={5} p={'15px'} px={0} pb={8}>
        {bugLanguagesFound &&  bugLanguagesFound.map((l: any)=>{
            return (
              <GridItem key={l.language} colSpan={{base: 12, md: 4, lg: 3, xl: 2}}>
                <Card borderTop={`5px solid ${LanguageColor(l.language)}`}>
                    <CardBody py={2} px={2}>
                      <Flex gap={2} verticalAlign={'middle'} alignItems={'center'}>
                        <LanguageIcons language={l.language} iconSize='sm' />
                        <Heading size={'xs'}>{l.language} ({l.count})</Heading>
                      </Flex>
                    </CardBody>
                </Card>
              </GridItem>
            )
        })}
      </Grid>
      
      <TableContainer>
        <Table size='sm'>
          <Thead>
            <Tr>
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
                  <Td  textAlign={'center'}>
                    <LanguageIcons iconSize='xs' language={bug.language} />
                  </Td>
                  <Td>
                    <Flex>
                      <Box border={'1px solid #ccc'} px={1} marginRight={3} borderRadius={5}>{bug.type}</Box>
                      <Code>{bug.message}</Code>
                    </Flex>
                  </Td>
                  <Td>{bug.URL}s</Td>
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
  )
};

export default Bugs;
