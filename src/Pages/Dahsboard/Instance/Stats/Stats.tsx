import { Card, CardBody, Grid, GridItem, Text, Stat, StatArrow, StatHelpText, StatLabel, StatNumber, Box, Flex, Input, Heading, Button, Popover, PopoverArrow, PopoverBody, PopoverCloseButton, PopoverContent, PopoverHeader, PopoverTrigger } from '@chakra-ui/react';
import React, { FC, useState, useEffect } from 'react';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css'; // Import the CSS
import { CiWarning } from 'react-icons/ci';
import { PiBrainLight } from 'react-icons/pi';
import HistoryChart from '../../HistoryChart/HistoryChart';
import { Bug } from '../../../../API/Model/Bugs.model';
import 'react-datepicker/dist/react-datepicker.css';
import { CiCalendar } from "react-icons/ci";
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { DateRange, DateRangePicker } from 'react-date-range';
import { addDays } from 'date-fns';
import './Stats.scss';

interface StatsProps {
  bugs: Bug[] | undefined
}

const Stats: FC<StatsProps> = ({ bugs }) => {
  const [filteredBugs, setFilteredBugs] = useState<Bug[]>([]);
  const [percentageChangeIssues, setPercentageChangeIssues] = useState<number>(0);
  const [percentageChangeAIResolved, setPercentageChangeAIResolved] = useState<number>(0);


  // Get the start and end dates of the current month
  const today = new Date();
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(today.getDate() - 30);
  
  // Set default dates for the date range picker
  const [startDate, setStartDate] = useState<Date>(thirtyDaysAgo);
  const [endDate, setEndDate] = useState<Date>(today);
  
  // Helper function to calculate percentage change
  const calculatePercentageChange = (newCount: number, oldCount: number) => {
    if (oldCount === 0) return newCount > 0 ? 100 : 0;
    return ((newCount - oldCount) / oldCount) * 100;
  };
  
  // Calculate the number of days in the selected range
  const daysInRange = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  };

  const toLocalReadableString = (date: { getTimezoneOffset: () => any; getTime: () => number; }) => {
    const offset = date.getTimezoneOffset();
    const adjustedDate = new Date(date.getTime() - offset * 60 * 1000);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    }).format(adjustedDate);
  }
  

  useEffect(() => {
    if (bugs) {
      const currentPeriodEnd = endDate ? new Date(endDate) : new Date();
      const currentPeriodStart = startDate ? new Date(startDate) : new Date(currentPeriodEnd.getTime() - (30 * 24 * 60 * 60 * 1000));
      const previousPeriodStart = new Date(currentPeriodStart.getTime() - (currentPeriodEnd.getTime() - currentPeriodStart.getTime()));

      const currentPeriodBugs = bugs.filter(bug => 
        new Date(bug.created_at) >= currentPeriodStart && new Date(bug.created_at) <= currentPeriodEnd
      );
      const previousPeriodBugs = bugs.filter(bug => 
        new Date(bug.created_at) >= previousPeriodStart && new Date(bug.created_at) < currentPeriodStart
      );

      setFilteredBugs(currentPeriodBugs);

      const currentPeriodAIResolved = currentPeriodBugs.filter(bug => bug.ai_responses.length > 0).length;
      const previousPeriodAIResolved = previousPeriodBugs.filter(bug => bug.ai_responses.length > 0).length;

      setPercentageChangeIssues(calculatePercentageChange(currentPeriodBugs.length, previousPeriodBugs.length));
      setPercentageChangeAIResolved(calculatePercentageChange(currentPeriodAIResolved, previousPeriodAIResolved));
    }
  }, [startDate, endDate, bugs]);

  return (
    <Grid templateColumns='repeat(12, 1fr)' mb={3} gap={3} p={5}>
      {/* Date Range Selector */}
      <GridItem colSpan={{ base: 12 }}>
        <Flex justifyContent="space-between" alignItems="center" mb={4}>
          <Heading size="sm">Stats</Heading>
          <Card shadow={'2xl'}>
            <CardBody p={1}>
            <Flex>
                  <Popover placement={'left'}>
                    <PopoverTrigger>
                    <Button style={{
                      background: 'white',
                      fontWeight: '500'
                    }}>
                      {startDate ? toLocalReadableString(startDate) : ''} / {endDate ? toLocalReadableString(endDate) : ''}
                      <Box ml={2}>
                        <CiCalendar size={'25px'} />
                      </Box>
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent>
                      <PopoverArrow />
                      <PopoverBody p={0}>
                        <DateRangePicker onChange={(item) => {
                          setStartDate(item.selection.startDate as Date);
                          setEndDate(item.selection.endDate as Date);
                        }} 
                        months={1}
                        editableDateInputs={true}
                        moveRangeOnFirstSelection={false}
                        color={'#1A202C'}
                        direction="vertical"
             
                        ranges={[{
                          startDate: startDate ? startDate : new Date(),
                          endDate: endDate ? endDate : new Date(),
                          key: 'selection',
                        }]}
                        />
                      </PopoverBody>
                    </PopoverContent>
                  </Popover>
                </Flex>
            </CardBody>
        </Card>
        </Flex>
      </GridItem>
      {/* Issues Detected Card */}
      <GridItem colSpan={{ base: 3 }}>
        <Card minHeight={'100%'} shadow={'none'} border={'2px dashed #F2F2F2'} background={'none'}>
          <CardBody>
            <Stat textAlign={'center'}>
              <Flex direction="row" justifyContent={'space-between'}>
                <Heading ml={2} mt={1} mb={4} size={'sm'}>
                Issues Detected
                </Heading>
                <Box background={'#F2F2F2'} height={'30px'} width={'30px'} borderRadius={'50%'} textAlign={'center'}>
                  <CiWarning size={20} style={{verticalAlign: 'middle', display: 'inline'}} />
                </Box>
              </Flex>
              <Flex direction={'column'} textAlign={'center'} alignItems={'center'} mt={5}>
                <Box style={{
                  background: '#0D0D0D',
                  color: 'white',
                  width: '50%',
                  borderRadius: '10px',
                  display: 'inline-block',
                }}>
                  <StatNumber>{filteredBugs.length}</StatNumber>
                  <StatHelpText>
                  <StatArrow type={percentageChangeIssues >= 0 ? 'increase' : 'decrease'} 
                      style={{ color: percentageChangeIssues >= 0 ? 'red' : 'green' }} />
                    {Math.abs(percentageChangeIssues).toFixed(2)}%
                  </StatHelpText>
                </Box>
                <StatHelpText mt={3}>
                  Compared to the previous {daysInRange()} days
                </StatHelpText>
              </Flex>
            </Stat>
          </CardBody>
        </Card>
      </GridItem>

      {/* AI Resolved Card */}
      <GridItem colSpan={{ base: 3 }}>
        <Card minHeight={'100%'} shadow={'none'} border={'2px dashed #F2F2F2'} background={'none'}>
          <CardBody>
            <Stat>
              <Flex direction="row" justifyContent={'space-between'}>
                <Heading ml={2} mt={1} mb={4} size={'sm'}>
                  AI Resolved
                </Heading>
                <Box background={'#F2F2F2'} height={'30px'} width={'30px'} borderRadius={'50%'} textAlign={'center'}>
                  <PiBrainLight size={20} style={{verticalAlign: 'middle', display: 'inline'}} />
                </Box>
              </Flex>
              <Flex direction={'column'} textAlign={'center'} alignItems={'center'} mt={5}>
                <Box style={{
                  background: '#0D0D0D',
                  color: 'white',
                  width: '50%',
                  borderRadius: '10px',

                }}>
                  <StatNumber>{filteredBugs.filter(bug => bug.ai_responses.length > 0).length}</StatNumber>
                  <StatHelpText>
                    <StatArrow type={percentageChangeAIResolved >= 0 ? 'increase' : 'decrease'} />
                    {Math.abs(percentageChangeAIResolved).toFixed(2)}%
                  </StatHelpText>
                </Box>
                <StatHelpText mt={3}>
                  Compared to the previous {daysInRange()} days
                </StatHelpText>
              </Flex>
            </Stat>
          </CardBody>
        </Card>
      </GridItem>
    
      {/* History Chart */}
      <GridItem colSpan={{base: 6}}>
        <HistoryChart data={filteredBugs} />
      </GridItem>
    </Grid>
  );
};

export default Stats;
