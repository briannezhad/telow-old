import { Text, TabPanel, Heading, Divider, TableContainer, Table, Tbody, Tr, Td, Box, Button, Flex, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay } from '@chakra-ui/react';
import moment from 'moment';
import React, { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { a11yLight } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { Bug } from '../../../../../../API/Model/Bugs.model';
import BugAI from './BugAI/BugAI';
import {CiStickyNote} from 'react-icons/ci'
import BugNotes from './BugNotes/BugNotes';
import { Resizable } from 're-resizable';

interface BugDetailsProps {
  bug?: Bug
}

const BugDetails: FC<BugDetailsProps> = (props) => {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const onOpenModal = () => setIsModalOpen(true);
  const onCloseModal = () => {setIsModalOpen(false)};
  
  return (
      <TabPanel pb={{base: '45px'}}>
        <Box mb={5}>
          <Flex justifyContent={'space-between'}>
            <Heading as="h4" fontSize={'sm'}>
              {props.bug?.type.toLocaleLowerCase()}
            </Heading>
            {/* <Button p={0} background={'none'} height={'20px'} _hover={{background: 'none', color: '#ccc'}} onClick={onOpenModal}>
              <CiStickyNote />
              <Modal size={'xl'} isOpen={isModalOpen} onClose={onCloseModal}>
                <ModalOverlay />
                <ModalContent>
                  <ModalHeader>Note</ModalHeader>
                  <ModalCloseButton />
                  <ModalBody p={1}>
                    <BugNotes Bug={props.bug} />
                  </ModalBody>
                </ModalContent>
              </Modal>
            </Button> */}
          </Flex>
          {props.bug?.message && (
            <SyntaxHighlighter language={props.bug?.language.toLowerCase()} wrapLongLines={true} style={a11yLight} customStyle={{fontFamily: 'monospace', fontSize: 13}}>
              {props.bug.message}
            </SyntaxHighlighter>
          )}
          <Text color={'black'} fontSize={10}>Reported @ {moment(props.bug?.created_at).format('MMMM Do, YYYY @ HH:mm:ss A')}</Text>
          <Divider mt={3} borderColor={'#eeeeee'} />
        </Box>
        <Box>
        <Heading as="h4" fontSize={'sm'}>
          Specification
        </Heading>
        <TableContainer>
          <Table size='sm' className='specification-table'>
            <Tbody>
            {props.bug?.url &&
              <Tr>
                <Td fontSize={12}>URL</Td>
                <Td fontSize={12}><Link target='_blank' to={props.bug.url}>{props.bug.url}</Link></Td>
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
                <Td fontSize={12}><Link target='_blank' to={props.bug.domain}>{props.bug.domain}</Link></Td>
              </Tr>
            }
            {props.bug?.instance_id &&
              <Tr>
                <Td fontSize={12}>Instance ID</Td>
                <Td fontSize={12}>{props.bug.instance_id}</Td>
              </Tr>
            }
            </Tbody>
          </Table>
        </TableContainer>
        </Box>

        <BugAI bug={props.bug} />

      </TabPanel>
  )
}

export default BugDetails;
