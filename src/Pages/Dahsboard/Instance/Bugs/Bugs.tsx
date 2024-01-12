import React, { FC, Suspense, lazy, useEffect, useRef, useState } from 'react';
import './Bugs.scss'
import { Bug } from "../../../../API/Model/Bugs.model"
import { Box, Text, Flex, Grid, GridItem, Heading, Input, InputGroup, Card, CardBody, InputRightElement, Spinner, Center, Divider, Button, ButtonGroup, IconButton, useClipboard, useToast} from '@chakra-ui/react';
import { useGetInstanceBugs } from '../../../../API/Hooks/Bugs';
import { useActiveInstanceStore } from '../../../../States/instancesStore';
import {  IoClipboard, IoClipboardOutline, IoSearch } from 'react-icons/io5';
import { Link, useParams} from 'react-router-dom';
import { Resizable } from 're-resizable';
import DataTraffic from '../../../../assets/lotties/data-traffic.json'
import { CiWarning } from 'react-icons/ci';
import { IoIosInformationCircle } from 'react-icons/io';
import Lottie from 'lottie-react';
import { BsWordpress } from 'react-icons/bs';
const BugInfo = lazy(() => import('./BugInfo/BugInfo'));
const ReportList = lazy(() => import('./ReportList/ReportList'));

interface BugsProps {}

const Bugs: FC<BugsProps> = (props) => {
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const getBugs: Bug[] | undefined = useGetInstanceBugs(activeInstance?.id);
  const [selectedBug, setSelectedBug] = useState<Bug | null>(null); // State to hold the selected bug details
  const [bugSearch, setBugSearch] = useState<string>('')
  const { onCopy, value, setValue, hasCopied } = useClipboard("");
  const toast = useToast()

  const handleReportSelect = (bug: Bug) => {
    setSelectedBug(bug);
  };

  useEffect(()=>{
    setValue(activeInstance.id)
  })

  const filterBugs = (bugs: Bug[], query: string): Bug[] => {
    if (!query) {
      return bugs;
    }
    const lowerCaseQuery = query.toLowerCase();
    return bugs.filter((bug) =>
      bug.message.toLowerCase().includes(lowerCaseQuery) ||
      bug.domain.toLowerCase().includes(lowerCaseQuery) ||
      bug.language.toLowerCase().includes(lowerCaseQuery) ||
      bug.type.toLowerCase().includes(lowerCaseQuery) ||
      bug.url.toLowerCase().includes(lowerCaseQuery) ||
      bug.error_code.includes(lowerCaseQuery)
    );
  };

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
    <Grid templateColumns='repeat(12, 1fr)' mb={3} gap={3} p={5}>
      {getBugs?.length !== 0 && activeInstance ? (
        <>
        <GridItem colSpan={{base: 4}} >
            <InputGroup
              borderColor="#CBD5E0"
              borderRadius="full" 
            >
              <InputRightElement
                height={'100%'}
                pointerEvents="none"
                children={<IoSearch size={22} style= {{marginRight: '20px'}} color="gray.400" />}
              />
              <Input
                onChange={(data)=>{setBugSearch(data.target.value)}}
                placeholder="Search"
                size="lg"
                _placeholder={{ color: "gray.500" }}
                _focus={{
                  borderColor: "gray.300", 
                  shadow: 'xl'      
                }}
                background={'#F2F2F2'}
                border={'none'}
                style={{
                  border: 'none',
                  background: '#F2F2F2',
                  padding: '0 1.5rem',
                  minHeight: '3.5rem',
                }}
                borderRadius="full"
              />
            </InputGroup>
        </GridItem>
        <GridItem colSpan={{base: 8}}></GridItem>
        <GridItem colSpan={{base: 5}}>
          <Card minHeight={'100%'} shadow={'none'} border={'2px dashed #F2F2F2'} borderRadius={'15px'} background={'none'}>
            <CardBody p={0}>
              <Flex direction="row" justifyContent={'space-between'} px={4} pt={4} pb={2}>
                <Heading ml={2} mt={1} mb={4} size={'sm'}>
                  Issues ({getBugs?.length})
                </Heading>
                <Box background={'#F2F2F2'} height={'30px'} width={'30px'} borderRadius={'50%'} textAlign={'center'} >
                  <CiWarning size={20} style={{verticalAlign: 'middle', display: 'inline'}} />
                </Box>
              </Flex>
              <Box>
                <Suspense fallback={<Center w='100%' h='100%' bg='white' color='#000'> <Spinner margin={'auto'} size='md' /> </Center>}>
                  <ReportList reports={filterBugs(getBugs ?? [], bugSearch)} onReportSelect={handleReportSelect}/>
                </Suspense>
              </Box>
            </CardBody>
          </Card>
        </GridItem>
        <GridItem colSpan={{base: 7}}>
          <Card shadow={'none'} border={'2px dashed #F2F2F2'} borderRadius={'15px'} background={'none'}>
            <CardBody p={0}>
              <Flex direction="row" justifyContent={'space-between'} px={4} pt={4} pb={2}>
                <Heading ml={2} mt={1} mb={4} size={'sm'}>
                  Details
                </Heading>
                <Box background={'#F2F2F2'} height={'30px'} width={'30px'} borderRadius={'50%'} textAlign={'center'} >
                  <IoIosInformationCircle size={20} style={{verticalAlign: 'middle', display: 'inline'}} />
                </Box>
              </Flex>
              <Box>
              {selectedBug && (
                <Suspense fallback={<Center w='100%' h='100%' bg='white' color='#000'> <Spinner margin={'auto'} size='md' /> </Center>}>
                  <BugInfo bug={selectedBug} />
                </Suspense>
              )}
              </Box>
            </CardBody>
          </Card>
        </GridItem>
        </>
      ): (
        <GridItem colSpan={{base: 12}}>
          <Box style={{
          textAlign: 'center',
          display: 'inline-block',
          width: '100%',
          height: '100%'
        }}>
          <Box width={{base:'70%', md:'30%'}} display={'inline-block'} height={'100%'} mt={10} pb={5} borderRadius={10}>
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
            {/* <Lottie
            style={{
              width: '100%',
              zIndex: -1,
              overflow: "hidden",
              display: 'inline-block',
              marginTop: '10%'
            }}
            animationData={DataTraffic} loop={true} /> */}
          </Box>
        </Box>
        </GridItem>
      )}
    </Grid>
  )
};

export default Bugs;

