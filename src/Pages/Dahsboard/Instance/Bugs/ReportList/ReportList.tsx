import React, { FC, useCallback, useEffect, useState } from 'react';
import { Bug } from '../../../../../API/Model/Bugs.model';
import './ReportList.scss';
import { Box, Flex, Grid, GridItem, Select, Text } from '@chakra-ui/react';
import LanguageIcons from '../../../../../Components/LanguageIcons/LanguageIcons';
import moment from 'moment';
import { PiBrainThin } from 'react-icons/pi';
import { useNavigate } from 'react-router-dom';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { useParams } from 'react-router-dom';


interface ReportListProps {
  reports: Bug[] | undefined;
  onReportSelect: (bug: Bug) => void;
}

const ReportList: FC<ReportListProps> = ({ reports, onReportSelect }) => {
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [reportsPerPage, setReportsPerPage] = useState(10);
  const navigate = useNavigate();
  const params = useParams();
  const itemId = params.id; 

  const indexOfLastReport = currentPage * reportsPerPage;
  const indexOfFirstReport = indexOfLastReport - reportsPerPage;
  const currentReports = reports?.slice(indexOfFirstReport, indexOfLastReport);
  const totalPages = Math.ceil((reports?.length || 0) / reportsPerPage);

  useEffect(() => {
    if (reports && reports.length > 0) {
      let reportToSelect;

      if (itemId) {
        reportToSelect = reports.find((bug: Bug) => bug.id == itemId) || null;
      }
      if (!reportToSelect) {
        reportToSelect = reports[0];
      }
  
      setSelectedReportId(reportToSelect.id);
      onReportSelect(reportToSelect);
    }
  }, [reports, itemId, onReportSelect, currentPage, reportsPerPage]);


  // Pagination logic
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  let startPage = Math.max(currentPage - 1, 1);
  let endPage = Math.min(startPage + 3, totalPages);

  if (currentPage > 1) {
    if (endPage < currentPage + 2) {
      endPage = currentPage + 2;
      startPage = endPage - 3;
    }
  }

  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = Math.max(endPage - 3, 1);
  }

  const visiblePageNumbers = pageNumbers.slice(startPage - 1, endPage);

  const handleItemClick = useCallback((report: Bug) => {
    setSelectedReportId(report.id);
    onReportSelect(report);
    navigate(`item/${report.id}`);
  }, [navigate, onReportSelect]);

  const toLocalReadableString = useCallback((date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    }).format(date);
  }, []);

  const handleReportsPerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setReportsPerPage(Number(event.target.value));
    setCurrentPage(1); // Reset to page 1 when the number of items per page changes
  };


  return (
    <>
      <Box className="report-list" overflowY="auto" maxH="500px" borderBottom={'1px solid #dadada'} px={7}>
        {currentReports?.map(report => (
          <Box
            mb="2"
            bg="white"
            p="4"
            key={report.id}
            borderBottom="1px solid #ccc"
            borderRight={report.id === selectedReportId ? '6px solid #0D0D0D' : ''}
            _hover={{
              boxShadow: '2xl',
              cursor: 'pointer',
              position: 'relative',
              borderRadius: 'lg',
              zIndex: 1,
              transform: 'translateX(-8px)',
            }}
            transition="box-shadow 0.2s, transform 0.2s"
            willChange="transform"
            onClick={() => handleItemClick(report)}
          >
            <Grid templateColumns="repeat(12, 1fr)" gap={2}>
              <GridItem colSpan={1}>
                <Flex direction={'column'} alignItems={'center'} textAlign={'center'} fontSize={'11px'} px={2} py={1} marginRight={3} borderRadius={5}>
                  <LanguageIcons language={report.language} iconSize='xs' />
                  <Text mt={2}>{report.language}</Text>
                </Flex>
              </GridItem>
              <GridItem colSpan={8}>
                <Flex direction={'column'} fontSize={'13px'} >
                  <Text mb={2} fontWeight={'bold'}>{moment(report.created_at).fromNow()}</Text>
                  <Text>{report.message} <Box color={'#595959'}>{report.created_at? '@ '+ toLocalReadableString(new Date(report.created_at)) : ''}</Box></Text>
                </Flex>
              </GridItem>
              <GridItem colSpan={3} textAlign={'center'} alignSelf={'center'}>
                {
                    report.ai_responses?.length > 0 ? (
                      <Box background={'#0D0D0D'} height={'27px'} width={'27px'} borderRadius={'50%'} textAlign={'center'} mr={2} position={'absolute'}>
                        <PiBrainThin color='white' size={15} style={{verticalAlign: 'middle', display: 'inline'}} />
                      </Box>
                    ): (
                      <Box position={'absolute'} background={'white'} height={'27px'} width={'27px'} borderRadius={'50%'} textAlign={'center'} border={'1px solid #0D0D0D'} mr={2}>
                        <PiBrainThin color='#0D0D0D' size={15} style={{verticalAlign: 'middle', display: 'inline'}} />
                      </Box>
                    )
                  }
                  <Text mt={1} fontSize={'13px'} fontWeight={'bold'}>View</Text>
              </GridItem>
            </Grid>
          </Box>
        ))}
      </Box>
      <Flex justifyContent={'space-between'} alignItems={'center'}>
        <Select value={reportsPerPage} onChange={handleReportsPerPageChange} maxWidth={'150px'} size={'sm'} borderRadius={10} ml={'3'} background={'#0D0D0D'} color={'white'}>
          <option value="5">5 per page</option>
          <option value="10">10 per page</option>
          <option value="20">20 per page</option>
          <option value="50">50 per page</option>
          <option value="50">100 per page</option>
        </Select>
        <Flex justifyContent="end" mt="4" mb="4">
        {currentPage > 1 && (
          <Box mx="1" px="4" py="2" cursor="pointer" onClick={() => setCurrentPage(currentPage - 1)} >
            <IoIosArrowBack />
          </Box>
        )}
        {visiblePageNumbers.map(pageNumber => (
          <Box
            key={pageNumber}
            mx="1"
            textAlign={'center'}
            paddingTop={'3px'}
            height={'30px'}
            width={'30px'}
            borderRadius={'50%'}
            cursor="pointer"
            bg={currentPage === pageNumber ? "#0D0D0D" : "white"}
            color={currentPage === pageNumber ? "white" : "black"}
            onClick={() => setCurrentPage(pageNumber)}
          >
            {pageNumber}
          </Box>
        ))}
        {currentPage < totalPages && (
          <Box mx="1" px="4" py="2" cursor="pointer" onClick={() => setCurrentPage(currentPage + 1)} >
            <IoIosArrowForward />
          </Box>
        )}
      </Flex>
      </Flex>
    </>
  );
};

export default ReportList;
