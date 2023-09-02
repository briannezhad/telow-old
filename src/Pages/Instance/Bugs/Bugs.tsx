import React, { FC } from 'react';
import './Bugs.scss'
import { Bug } from "../../../API/Model/Bugs.model"
import { Box, Button, Card, CardBody, Code, Flex, Grid, Heading, Table, TableContainer, Tbody, Td, Th, Thead, Tr, GridItem } from '@chakra-ui/react';
import { useGetInstanceBugs } from '../../../API/Hooks/Bugs';
import { useParams } from 'react-router-dom';
import { MdReplay } from 'react-icons/md';
import { GiArtificialIntelligence } from 'react-icons/gi';
import LanguageIcons, {LanguageColor} from '../../../Components/LanguageIcons/LanguageIcons';
import _ from 'lodash';
import moment from 'moment';
import { Instances } from '../../../API/Model/Instances.model';

interface BugsProps {
  instance?: Instances
}

const Bugs: FC<BugsProps> = (props) => {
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
      <Heading mb={4} size={'md'}>
        {props.instance?.domain ? props.instance?.domain : ""} ({bugs ? bugs?.length : '0'})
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
  )
};

export default Bugs;
