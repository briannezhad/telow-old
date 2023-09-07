import { TabPanels, Text, TabPanel, Heading, Divider, TableContainer, Table, Tbody, Tr, Td, Box, Button } from '@chakra-ui/react';
import moment from 'moment';
import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { a11yDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { Bug } from '../../../API/Model/Bugs.model';


interface BugDetailsProps {
  bug?: Bug
}

const BugDetails: FC<BugDetailsProps> = (props) => {
  return (
      <TabPanel backgroundColor={'rgb(43 43 43)'} height={'100vh'}>
        <Box mb={5}>
          <Heading as="h4" fontSize={'sm'} color={'white'}>
            {props.bug?.type.toLocaleLowerCase()}
          </Heading>
          {props.bug?.message && (
            <SyntaxHighlighter language={props.bug?.language.toLowerCase()} wrapLongLines={true} style={a11yDark} customStyle={{fontFamily: 'monospace', fontSize: 13}}>
              {props.bug.message}
            </SyntaxHighlighter>
          )}
          <Text color={'white'} fontSize={10}>Reported @ {moment(props.bug?.created_at).format('MMMM Do, YYYY @ HH:mm:ss A')}</Text>
          <Divider mt={3} borderColor={'#5c5c5c'} />
        </Box>
        <Box>
        <Heading as="h4" fontSize={'sm'} color={'white'}>
          Specification
        </Heading>
        <TableContainer>
          <Table size='sm' color={'white'} className='specification-table'>
            <Tbody>
            {props.bug?.URL &&
              <Tr>
                <Td fontSize={12}>URL</Td>
                <Td fontSize={12}><Link target='_blank' to={props.bug.URL}>{props.bug.URL}</Link></Td>
              </Tr>
            }
            {props.bug?.language &&
              <Tr>
                <Td fontSize={12}>Language</Td>
                <Td fontSize={12}>{props.bug.language}</Td>
              </Tr>
            }
            {props.bug?.error_code &&
              <Tr>
                <Td fontSize={12}>Error Code</Td>
                <Td fontSize={12}>{props.bug.error_code}</Td>
              </Tr>
            }
            {props.bug?.domain &&
              <Tr>
                <Td fontSize={12}>Domain</Td>
                <Td fontSize={12}>{props.bug.domain}</Td>
              </Tr>
            }
            {props.bug?.instance_id &&
              <Tr>
                <Td fontSize={12}>Instance ID</Td>
                <Td fontSize={12}>{props.bug.instance_id}</Td>
              </Tr>
            }
            {props.bug?.ai_response_id &&
              <Tr>
                <Td fontSize={12}>AI Response ID</Td>
                <Td fontSize={12}>{props.bug.ai_response_id}</Td>
              </Tr>
            }
            </Tbody>
          </Table>
        </TableContainer>
        <Heading as="h4" fontSize={'sm'} color={'white'} mt={5}>
          AI
        </Heading>
        <Box margin={'auto'} mt={10} width={{base: '50%'}} textAlign={'center'}>
          <Heading color={'white'}>
            Artificial Intelligence (AI)
          </Heading>
          <Box mt={3} color={'white'}>
            <p>Telow AI can now find a solution to your bug by generating steps to resolve your issue.</p>
            <Button mt={3} backgroundColor={'#A1FE01'} color={'#000'} size='sm'>
              Find A Solution Now
            </Button>
          </Box>
        </Box>
        </Box>
        
      </TabPanel>
  )
}

export default BugDetails;
