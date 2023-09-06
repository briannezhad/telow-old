import React, { FC, useEffect, useRef, useState } from 'react';
import './Bugs.scss'
import { Bug } from "../../../API/Model/Bugs.model"
import { Box, Text, Flex, Grid, GridItem} from '@chakra-ui/react';
import { useGetInstanceBugs } from '../../../API/Hooks/Bugs';
import { Route, Routes, useParams, useNavigate, Link, Outlet, Navigate } from 'react-router-dom';
import LanguageIcons from '../../../Components/LanguageIcons/LanguageIcons';
import HistoryChart from '../../../Components/HistoryChart/HistoryChart';
import {AgGridReact} from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { ColDef, ColGroupDef} from 'ag-grid-community';
import BugInfo from '../../../Components/BugInfo/BugInfo';
import BugDetails from '../../../Components/BugInfo/BugDetails/BugDetails';

interface BugsProps {}

const Bugs: FC<BugsProps> = (props) => {
  const params = useParams()
  const bugs: Bug[] | undefined = useGetInstanceBugs(useParams() ? params.id : '');
  const [rowData, setRowData] = useState<Bug[]>();
  const gridRef = useRef<AgGridReact<Bug>>(null);
  const [selectedRow, setSelectedRow] = useState<Bug[]>()
  const [selectRow, setSelectRow] = useState<number | null>(null)
  let navigate = useNavigate();

  useEffect(()=>{
    setRowData(bugs)
  }, [rowData, selectRow])

  const selectFirstRow = async () => {
    if(gridRef.current?.api){
      await gridRef.current.api.forEachNode((node)=>{
          if (node.rowIndex === 0) {
            node.setSelected(true);
            setSelectRow(0)
          }
      })
    }
  }



  const [columnDefs, setColumnDefs] = useState<(ColDef<Bug, any> | ColGroupDef<Bug>)[] | null | undefined>([
    {
      field: 'message',
      filter: true,
      headerName: 'Error Message',
      suppressNavigable: true,
      cellClass: 'no-border',
      cellRenderer: (data: any)=>(<Text fontSize={12} fontFamily={'monospace'}>{data.value}</Text>)
    },
    {
      field: 'type',
      filter: true,
      suppressNavigable: true,
      cellClass: 'no-border',
      cellRenderer: (data: any)=>(<Box display={'inline'} fontFamily={'monospace'} fontSize={'11px'} border={'1px solid #ccc'} px={2} py={1} marginRight={3} borderRadius={5}>{data.value}</Box>)
    },
    {
      field: 'error_code',
      headerName: 'Language Code',
      suppressNavigable: true,
      cellClass: 'no-border',
      cellRenderer: (data: any)=>(<Flex alignItems={'center'} fontSize={'11px'} px={2} py={1} marginRight={3} borderRadius={5}><LanguageIcons language={data.data.language} iconSize='xs' /><Text ml={2}>{data.value}</Text></Flex>)
    }
  ]);

  const onSelectionChanged = (data: any) => {
    const selectedRow = gridRef.current?.api.getSelectedRows();
    setSelectedRow(selectedRow)
  }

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
                  columnDefs={columnDefs}
                  defaultColDef={{resizable: true}}
                  rowSelection='single'
                  onSelectionChanged={onSelectionChanged}
                  onFirstDataRendered={selectFirstRow}
                />
              </Box>
            </GridItem>
            <GridItem colSpan={8}>
              <Box style={{height: '100vh'}} background={'white'}>
                {selectedRow && (
                  <Navigate to={`item/${selectedRow[0].id}`} replace={true}  />
                )}
                <Outlet />
              </Box>
            </GridItem>
          </>
        ): (
         <>No Bugs</>
        )}
      </Grid>
    </Box>
  )
};

export default Bugs;

