import React, { FC, useEffect, useState} from 'react';
import './BugInfo.scss'
import { Bug } from '../../API/Model/Bugs.model';
import { Box, Divider, Heading, Table, TableContainer, Tbody, Td, Tr } from '@chakra-ui/react';
import { Tabs, TabList, TabPanels, Tab, TabPanel, Text } from '@chakra-ui/react'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { a11yDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import moment from 'moment';
import { Link } from 'react-router-dom';


interface BugInfoProps {
  bug?: Bug
}

const BugInfo: FC<BugInfoProps> = (props) => {
  const [bug, setBug] = useState<Bug | undefined>()

  useEffect(()=>{
    setBug(props.bug)
  })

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
              <TabPanel backgroundColor={'rgb(43 43 43)'} height={'100vh'}>
                <Box mb={5}>
                  <Heading as="h4" fontSize={'sm'} color={'white'}>
                    {bug!.type.toLocaleLowerCase()}
                  </Heading>
                  {bug.message && (
                    <SyntaxHighlighter language={bug.language.toLowerCase()} wrapLongLines={true} style={a11yDark} customStyle={{fontFamily: 'monospace', fontSize: 13}}>
                      {bug.message}
                    </SyntaxHighlighter>
                  )}
                  <Text color={'white'} fontSize={10}>Reported @ {moment(bug.created_at).format('MMMM Do, YYYY @ HH:mm:ss A')}</Text>
                  <Divider mt={3} borderColor={'#5c5c5c'} />
                </Box>
                <Box>
                <Heading as="h4" fontSize={'sm'} color={'white'}>
                  Specification
                </Heading>
                <TableContainer>
                  <Table size='sm' color={'white'} className='specification-table'>
                    <Tbody>
                    {bug.URL &&
                      <Tr>
                        <Td fontSize={12}>URL</Td>
                        <Td fontSize={12}><Link target='_blank' to={bug.URL}>{bug.URL}</Link></Td>
                      </Tr>
                    }
                    {bug.language &&
                      <Tr>
                        <Td fontSize={12}>Language</Td>
                        <Td fontSize={12}>{bug.language}</Td>
                      </Tr>
                    }
                    {bug.error_code &&
                      <Tr>
                        <Td fontSize={12}>Error Code</Td>
                        <Td fontSize={12}>{bug.error_code}</Td>
                      </Tr>
                    }
                    {bug.domain &&
                      <Tr>
                        <Td fontSize={12}>Domain</Td>
                        <Td fontSize={12}>{bug.domain}</Td>
                      </Tr>
                    }
                    {bug.instance_id &&
                      <Tr>
                        <Td fontSize={12}>Instance ID</Td>
                        <Td fontSize={12}>{bug.instance_id}</Td>
                      </Tr>
                    }
                    </Tbody>
                  </Table>
                </TableContainer>
                </Box>

              </TabPanel>
              <TabPanel>
                <p>two!</p>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      ):(
        <>Select a Bug.</>
      )}
    </>
  )
};

export default BugInfo;
