import React, { FC, Suspense, lazy, useEffect, useRef, useState } from 'react';
import './Bugs.scss'
import { Bug } from "../../../../API/Model/Bugs.model"
import { Box, Text, Flex, Grid, GridItem, Heading, Input, InputGroup, Card, CardBody, InputRightElement, Spinner, Center} from '@chakra-ui/react';
import { useGetInstanceBugs } from '../../../../API/Hooks/Bugs';
import { useActiveInstanceStore } from '../../../../States/instancesStore';
import {  IoSearch } from 'react-icons/io5';
import { useParams} from 'react-router-dom';
import { Resizable } from 're-resizable';
import { CiWarning } from 'react-icons/ci';
import { IoIosInformationCircle } from 'react-icons/io';
const BugInfo = lazy(() => import('./BugInfo/BugInfo'));
const ReportList = lazy(() => import('./ReportList/ReportList'));

interface BugsProps {}

const Bugs: FC<BugsProps> = (props) => {
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const getBugs: Bug[] | undefined = useGetInstanceBugs(activeInstance?.id);
  const [selectedBug, setSelectedBug] = useState<Bug | null>(null); // State to hold the selected bug details
  const [bugSearch, setBugSearch] = useState<string>('')
  const params = useParams();
  const itemId = params.id; 

  useEffect(() => {
    if (itemId && getBugs?.length !== 0) {
      const selectedBug = getBugs?.find((bug: Bug) => bug.id == itemId) || null;
      setSelectedBug(selectedBug);
    }
    console.log(getBugs)
  }, [itemId, getBugs]);

  const handleReportSelect = (bug: Bug) => {
    setSelectedBug(bug);
  };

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
        <></>
      )}
    </Grid>
  )
};

export default Bugs;

