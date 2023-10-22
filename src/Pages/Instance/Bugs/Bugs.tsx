import React, { FC, useEffect, useRef, useState } from 'react';
import './Bugs.scss'
import { Bug } from "../../../API/Model/Bugs.model"
import { Box, Text, Flex, Grid, GridItem, Heading, Divider, useClipboard,  ButtonGroup, Button, IconButton, useToast, Input, InputGroup, InputLeftElement} from '@chakra-ui/react';
import { useGetInstanceBugs } from '../../../API/Hooks/Bugs';
import { Outlet, Navigate, Link} from 'react-router-dom';
import LanguageIcons from '../../../Components/LanguageIcons/LanguageIcons';
import HistoryChart from '../../../Components/HistoryChart/HistoryChart';
import {AgGridReact} from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { ColDef, ColGroupDef} from 'ag-grid-community';
import { useActiveInstanceStore } from '../../../States/instancesStore';
import Lottie from "lottie-react";
import DataTraffic from '../../../assets/lotties/data-traffic.json'
import { BsWordpress } from 'react-icons/bs';
import { IoClipboard, IoClipboardOutline, IoSearchOutline } from 'react-icons/io5';
import { useParams} from 'react-router-dom';
import { Resizable } from 're-resizable';
import { float } from 'aws-sdk/clients/cloudfront';

interface BugsProps {}

const Bugs: FC<BugsProps> = (props) => {
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const getBugs: Bug[] | undefined = useGetInstanceBugs(activeInstance?.id);
  const gridRef = useRef<AgGridReact<Bug>>(null);
  const [selectRow, setSelectRow] = useState<number | null>(null)
  const [selectedRow, setSelectedRow] = useState<Bug[]>()
  const { onCopy, value, setValue, hasCopied } = useClipboard("");
  const toast = useToast()
  const [columnDefs, setColumnDefs] = useState<(ColDef<Bug, any> | ColGroupDef<Bug>)[] | null | undefined>([]);
  const params = useParams()
  const [bugSearch, setBugSearch] = useState<string>('')

  useEffect(()=>{
    setValue(activeInstance.id)
    console.log(window.innerWidth)
  })
  
  useEffect(()=>{
    setColumnDefs([
      {
        field: 'message',
        filter: true,
        headerName: 'Error Message',
        suppressNavigable: true,
        flex: 1,
        cellClass: 'no-border',
        cellRenderer: (data: any)=>(<Text fontSize={12} fontFamily={'monospace'}>{data.value}</Text>)
      },
      {
        field: 'type',
        filter: true,
        flex: 1,
        suppressNavigable: true,
        cellClass: 'no-border',
        cellRenderer: (data: any)=>(<Box display={'inline'} fontFamily={'monospace'} fontSize={'11px'} border={'1px solid #ccc'} px={2} py={1} marginRight={3} borderRadius={5}>{data.value}</Box>)
      },
      {
        field: 'error_code',
        flex: 1,
        headerName: 'Language/Code',
        suppressNavigable: true,
        cellClass: 'no-border',
        cellRenderer: (data: any)=>(<Flex alignItems={'center'} fontSize={'11px'} px={2} py={1} marginRight={3} borderRadius={5}><LanguageIcons language={data.data.language} iconSize='xs' /><Text ml={2}>{data.value}</Text></Flex>)
      },
      {
        field: 'url',
        flex: 1,
        headerName: 'URL',
        suppressNavigable: true,
        cellClass: 'no-border',
        cellRenderer: (data: any)=>(<Flex alignItems={'center'} fontSize={'11px'} px={2} py={1} marginRight={3} borderRadius={5}><Link target='_blank' to={data.value}><Text ml={2}>{data.value}</Text></Link></Flex>)
      }
    ])
  }, [selectRow, getBugs])

  const selectFirstRow = async () => {
    if(gridRef.current?.api){
      await gridRef.current.api.forEachNode((node)=>{
          if(node){
            if (node.data?.id == params.id) {
              node.setSelected(true);
              setSelectRow(node.rowIndex)
            }else{
              if (node.rowIndex === 0) {
                node.setSelected(true);
                setSelectRow(node.rowIndex)
              }
            }
          }
      })
    }
  }

  const onSelectionChanged = (data: any) => {
    const selectedRow = gridRef.current?.api.getSelectedRows();
    if(selectedRow){
      setSelectedRow(selectedRow)
    }
  }

  const InstanceIDCopied = () => {
    onCopy()
    toast({
      title: 'Instance ID Copied.',
      status: 'success',
      duration: 9000,
      isClosable: true,
    })
  }

  return (
    <Box overflow={{base: 'hidden', md: 'initial'}}>
      {getBugs?.length !== 0 && activeInstance ? (
        <>
          <Grid templateColumns='repeat(12, 1fr)' background={'#f6f6f6'} border={'1px solid #e8e8e8'}>
            <Resizable 
              defaultSize={{
                width: window.innerWidth > 768 ? window.innerWidth / 2.5 : window.innerWidth,
                height: '100%',
              }}
              
              minHeight={'100%'}
            >

            
            <GridItem colSpan={{base: 12, md: 3}}>
              <Box padding={'25px'}>
                <Box maxWidth={'350px'}>
                  <HistoryChart data={getBugs} chartHeader={true} />
                </Box>
              </Box>
              <Box className='ag-theme-alpine' style={{height: '100vh'}} borderRight={'1px solid #e8e8e8'} overflowY={'scroll'}>
                <InputGroup>
                  <InputLeftElement pointerEvents='none'>
                    <IoSearchOutline style={{marginTop: '10px'}} size={'1.25em'} color='#949494' />
                  </InputLeftElement>
                  <Input 
                    placeholder='Search for Bug' 
                    onChange={(data)=>{setBugSearch(data.target.value)}} 
                    size='lg' 
                    _focusVisible={{outline: 0}}
                    style={{
                      background: 'white',
                      borderRadius: 0
                    }}
                  />
                </InputGroup>
                <AgGridReact
                  ref={gridRef}
                  rowData={getBugs}
                  suppressCellFocus={true}
                  columnDefs={columnDefs}
                  defaultColDef={{resizable: true}}
                  rowSelection='single'
                  quickFilterText={bugSearch}
                  onSelectionChanged={onSelectionChanged}
                  onFirstDataRendered={selectFirstRow}
                />
              </Box>
              <Box id='dragger'></Box>
            </GridItem>
            </Resizable>
            <GridItem colSpan={{base: 12, md: 11}}  backgroundColor={'rgb(43 43 43)'} className='details'>
              <Box overflowY={'scroll'}>
                {selectedRow && (
                  <>
                    <Navigate to={`item/${selectedRow[0].id}`} />
                    <Outlet />
                  </>
                )}
              </Box>
            </GridItem>
          </Grid>
        </>
      ): (
        <Box height={'100vh'} style={{
          textAlign: 'center',
          display: 'inline-block',
          width: '100%',
          backgroundColor: '#f7f7f7'
        }}>
          <Box height={'100%'} width={{base:'70%', md:'30%'}} display={'inline-block'} mt={10}>
             <Heading fontSize={'xl'} fontWeight={'600'} mt={4}>
              No Bug!
            </Heading>
            <Text mt={2}>We're are monitoring your instance for bugs. <br />Make sure you install Telow.</Text>
            <Divider mt={5} />
            <Box my={1} pt={8}>
              <Flex mb={2} p={0} justifyContent={'center'}>
                <ButtonGroup size='sm' isAttached variant='outline' onClick={InstanceIDCopied}>
                    <Button fontSize={13} fontWeight={'400'} fontFamily={'monospace'}>{value}</Button>
                    <IconButton aria-label='Add to friends' icon={hasCopied ? <IoClipboard /> : <IoClipboardOutline />} />
                </ButtonGroup>
              </Flex>
              <Box mt={5} style={{padding: '20px', borderRadius: '5px', backgroundColor: '#efefef'}}>
                <Heading size={'sm'} mb={3}>Tracking Support</Heading>
                <Flex justifyContent={'center'}>
                  <Link style={{display: 'inline-block'}} target='_blank' to={'https://docs.telow.com/s/start/doc/telow-wordpress-plugin-zip-BzBHQ93p26'}><BsWordpress /></Link>
                </Flex>
              </Box>
            </Box>
            <Lottie
            style={{
              width: '100%',
              zIndex: -1,
              overflow: "hidden",
              display: 'inline-block',
              marginTop: '10%'
            }}
            animationData={DataTraffic} loop={true} />
          </Box>
        </Box>
       )}
    </Box>
  )
};

export default Bugs;

