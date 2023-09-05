import React, { FC, useEffect, useRef, useState } from 'react';
import './Bugs.scss'
import { Bug } from "../../../API/Model/Bugs.model"
import { Box, Button, Text, Card, CardBody, Code, Flex, Grid, Heading, Table, TableContainer, Tbody, Td, Th, Thead, Tr, GridItem, AvatarGroup, Divider, Stat, StatGroup, StatLabel, StatNumber } from '@chakra-ui/react';
import { useGetInstanceBugs } from '../../../API/Hooks/Bugs';
import { Link, useParams } from 'react-router-dom';
import { MdReplay } from 'react-icons/md';
import { GiArtificialIntelligence } from 'react-icons/gi';
import LanguageIcons, {LanguageColor} from '../../../Components/LanguageIcons/LanguageIcons';
import _ from 'lodash';
import moment from 'moment';
import HistoryChart from '../../../Components/HistoryChart/HistoryChart';
import { BiTrashAlt } from 'react-icons/bi';
import {AgGridReact} from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'; // Core grid CSS, always needed
import 'ag-grid-community/styles/ag-theme-alpine.css'; // Optional theme CSS
import { ColDef, ColGroupDef, Column} from 'ag-grid-community';

interface BugsProps {}

const Bugs: FC<BugsProps> = (props) => {
  const params = useParams()
  const bugs: Bug[] | undefined = useGetInstanceBugs(useParams() ? params.id : '');
  const [rowData, setRowData] = useState<Bug[]>();
  const gridRef = useRef<AgGridReact<Bug>>(null);

  useEffect(()=>{
    setRowData(bugs)
  })



  const [columnDefs, setColumnDefs] = useState<(ColDef<Bug, any> | ColGroupDef<Bug>)[] | null | undefined>([
    {
      field: 'message',
      filter: true,
      headerName: 'Error Message',
      cellRenderer: (data: any)=>(<Text fontSize={12} fontFamily={'monospace'}>{data.value}</Text>)
    },
    {
      field: 'type',
      filter: true,
      cellRenderer: (data: any)=>(<Box display={'inline'} fontFamily={'monospace'} fontSize={'11px'} border={'1px solid #ccc'} px={2} py={1} marginRight={3} borderRadius={5}>{data.value}</Box>)
    },
    {
      field: 'error_code',
      headerName: 'Language Code',
      cellRenderer: (data: any)=>(<Flex alignItems={'center'} fontSize={'11px'} px={2} py={1} marginRight={3} borderRadius={5}><LanguageIcons language={data.data.language} iconSize='xs' /><Text ml={2}>{data.value}</Text></Flex>)
    }
  ]);

  const gridOptions = {
    columnDefs: columnDefs,
    defaultColDef: {
      resizable: true,
    },
  };

  return (
    <Box>
      <Grid templateColumns='repeat(12, 1fr)' gap={5} p={'15px'} px={5} py={5} background={'#f6f6f6'} border={'1px solid #e8e8e8'}>
        {bugs?.length != 0 && (
          <GridItem colSpan={4}>
            <HistoryChart data={bugs} />
          </GridItem>
        )}
      </Grid>
      <Grid templateColumns='repeat(12, 1fr)'>
        {bugs?.length != 0 ? (
          <>
            <GridItem colSpan={4}>
              <Box className='ag-theme-alpine' style={{height: '100vh'}} borderRight={'1px solid #e8e8e8'}>
                <AgGridReact
                  ref={gridRef}
                  rowData={rowData}
                  gridOptions={gridOptions}
                />
              </Box>
            </GridItem>
            <GridItem colSpan={4}>
              
            </GridItem>
          </>
        ): (
         <>No Bugs</>
        )}
      </Grid>
        
 
       {/* <TableContainer>
       <Table size='sm'>
         <Thead>
           <Tr>
             <Th></Th>
             <Th></Th>
             <Th width={'300px'}>Bug</Th>
             <Th>URL</Th>
             <Th></Th>
           </Tr>
         </Thead>
         <Tbody>
           {bugs?.map((bug)=>{
             return (
               <Tr key={bug.id}>
                 <Td>
                   <LanguageIcons iconSize='xs' language={bug.language} />
                 </Td>
                 <Td>
                   {moment(bug.created_at).format('MMM Do, YYYY @ h:mm:ss a')}
                 </Td>
                 <Td>
                   <Flex>
                     <Box fontSize={'11px'} border={'1px solid #ccc'} px={2} marginRight={3} borderRadius={5}>{bug.type}</Box>
                     <Box fontSize={'11px'} border={'1px solid #ccc'} px={2} marginRight={3} borderRadius={5}>Code: {bug.error_code}</Box>
                     <Box fontSize={12}>{bug.message}</Box>
                   </Flex>
                 </Td>
                 <Td fontSize={'12px'}>
                   <Link target='_blank' to={bug.URL}>{bug.URL}</Link>
                 </Td>
                 <Td>
                 <Flex gap={2}>
                   <Button  size='xs' backgroundColor={'white'} border={'1px solid #ccc'}><GiArtificialIntelligence /></Button>
                   <Button size='xs'><MdReplay /></Button>
                   <Button size='xs'><BiTrashAlt /></Button>
                 </Flex>
                 </Td>
               </Tr>
             )
           })}
         </Tbody>
       </Table>
     </TableContainer>  */}

    </Box>
  )
};

export default Bugs;
