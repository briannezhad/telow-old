import React, { FC } from 'react';
import './Bugs.scss'
import { Bug } from "../../../API/Model/Bugs.model"
import { Avatar, Box, Divider, Heading, Table, TableContainer, Tbody, Td, Tfoot, Th, Thead, Tr } from '@chakra-ui/react';
import { useGetInstanceBugs } from '../../../API/Hooks/Bugs';
import { useParams } from 'react-router-dom';
import {TbBrandHtml5, TbBrandJavascript, TbBrandPython, TbFileUnknown } from 'react-icons/tb'
import { BiLogoPhp } from 'react-icons/bi';
import LanguageIcons from '../../../Components/LanguageIcons/LanguageIcons';

interface BugsProps {}

const Bugs: FC<BugsProps> = () => {
  const params = useParams()
  const bugs: Bug[] | undefined = useGetInstanceBugs(useParams() ? params.id : '');
  return (
    <Box>
      <Heading m={0} size={'md'}>
        Bugs
      </Heading>
      <Divider borderColor={'blackAlpha.200'} my={5} />
      <TableContainer>
        <Table size='sm'>
          <Thead>
            <Tr>
              <Th>Language</Th>
              <Th>Message</Th>
              <Th>URL</Th>
              <Th>Type</Th>
            </Tr>
          </Thead>
          <Tbody>
            {bugs?.map((bug)=>{
              return (
                <Tr key={bug.id}>
                  <Td width={'100px'} textAlign={'center'}>
                    <LanguageIcons iconSize='xs' language={bug.language} />
                  </Td>
                  <Td>{bug.message}</Td>
                  <Td>{bug.URL}s</Td>
                  <Td>{bug.type}</Td>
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
