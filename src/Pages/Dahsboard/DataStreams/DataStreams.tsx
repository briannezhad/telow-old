/* eslint-disable no-underscore-dangle */
import {
  Box,
  Flex,
  Grid,
  GridItem,
  Input,
  Text,
  Image,
  SimpleGrid,
  Button,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
} from '@chakra-ui/react';
import { FC, useEffect, useState } from 'react';
import moment from 'moment';
import { GoBug } from 'react-icons/go';
import { Link } from 'react-router-dom';
// eslint-disable-next-line import/no-extraneous-dependencies
import { gapi } from 'gapi-script';
import { IoIosLink } from 'react-icons/io';
import './DataStreams.scss';
import axios, { AxiosResponse } from 'axios';
import { IoAnalyticsOutline } from 'react-icons/io5';
import { DateRangePicker } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { CiCalendar } from 'react-icons/ci';
import Lottie from 'lottie-react';
import Radar from '../../../Assets/lotties/Radar.json';
import Wave from '../../../Assets/lotties/waves.json';
import { useBugSteam } from '../../../API/Hooks/BugsHook';
import useGetGAConnect from '../../../API/Hooks/Connects/GAHook';
import { DataStream, GAPIResponseRow } from '../../../API/Model/StreamModel';
import { Bug } from '../../../API/Model/BugsModel';
import GoogleAnalyticsIcon from '../../../Assets/thirdparty/google-analytics.svg';
import { GAConnect } from '../../../API/Model/Connects/GAModel';

interface DataStreamsProps {
  instanceId: string;
}

const DataStreams: FC<DataStreamsProps> = ({ instanceId }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [streams, setStreams] = useState<DataStream[]>([]);
  const getGAConnects = useGetGAConnect();

  const today = new Date();
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(today.getDate() - 30);

  const [startDate, setStartDate] = useState<Date>(thirtyDaysAgo);
  const [endDate, setEndDate] = useState<Date>(today);

  /**
   * Data Sources
   */
  const bugStream = useBugSteam(instanceId);
  const [gaStream, setGAStream] = useState<GAPIResponseRow[]>([]);

  const getGAViews = async (gaConnect: GAConnect) => {
    gapi.client
      .request({
        method: 'POST',
        path: `https://analyticsdata.googleapis.com/v1beta/${gaConnect.view_id}:runReport`,
        body: JSON.stringify({
          dateRanges: [{ startDate: '90daysAgo', endDate: 'today' }],
          dimensions: [{ name: 'date' }, { name: 'hour' }, { name: 'minute' }],
          metrics: [
            { name: 'activeUsers' },
            { name: 'newUsers' },
            { name: 'sessions' },
            { name: 'bounceRate' },
          ],
        }),
      })
      .then(
        (response) => {
          setGAStream(response.result.rows);
        },
        (error) => {
          console.error(error);
        }
      );
  };

  useEffect(() => {
    if (!getGAConnects) return;
    const setAuth = () => {
      const url: string = 'https://oauth2.googleapis.com/token';
      const params = new URLSearchParams({
        client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
        client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
        grant_type: 'refresh_token',
        refresh_token: getGAConnects.refresh_token,
      });

      axios
        .post(url, params, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        })
        .then((response: AxiosResponse) => {
          gapi.auth.setToken({
            access_token: response.data.access_token,
            expires_in: (365 * 24 * 60 * 60).toString(),
            error: '',
            state: '',
          });
          getGAViews(getGAConnects);
        })
        .catch((error) => {
          throw new Error(`Error: Failed to receive access token --> ${error}`);
        });
    };

    gapi.load('client:auth2', setAuth);
  }, [getGAConnects]);

  /**
   * Data Transformations Functions
   */
  const bugTransform = (bugs: Bug[]): DataStream[] => {
    if (bugs?.length === 0) return [];
    return bugs.map((bug) => {
      const dateConvert = new Date(bug.created_at);
      return {
        id: `bug_${bug.id}`,
        type: 'bugs',
        object: bug,
        date: dateConvert,
      };
    }) as unknown as DataStream[];
  };

  const gaTransform = (gaData: GAPIResponseRow[]): DataStream[] => {
    const padWithZero = (number: number): string => {
      return number.toString().padStart(2, '0');
    };

    if (gaData?.length === 0) return [];
    return gaData?.map((data) => {
      const dateString = data.dimensionValues[0].value; // Assuming 'YYYYMMDD'
      const hourString = padWithZero(
        parseInt(data.dimensionValues[1].value, 10)
      );
      const minuteString = padWithZero(
        parseInt(data.dimensionValues[2].value, 10)
      );

      const formattedDateString = `${dateString.substring(0, 4)}-${dateString.substring(4, 6)}-${dateString.substring(6, 8)}T${hourString}:${minuteString}:00`;

      const dateObject = new Date(formattedDateString);

      return {
        id: `ga_${dateString}_${hourString}_${minuteString}`,
        type: 'ga',
        object: {
          date: dateObject,
          active_users: data.metricValues[0].value,
          new_users: data.metricValues[1].value,
          sessions: data.metricValues[2].value,
          bounce_rate: data.metricValues[3].value,
        },
        date: dateObject,
      };
    }) as unknown as DataStream[];
  };

  /**
   * Unified Data Streams
   */
  useEffect(() => {
    const unifiedStream = async () => {
      const combinedStreams: DataStream[] = [];
      /* Bug Data Transform */
      if (bugStream) {
        const transformedBugs = bugTransform(bugStream);
        combinedStreams.push(...transformedBugs);
      }

      /* GA Data Transform */
      if (gaStream) {
        const transformedGA = gaTransform(gaStream);
        combinedStreams.push(...transformedGA);
      }
      combinedStreams.sort(
        (a, b) => moment(b.date).valueOf() - moment(a.date).valueOf()
      );
      setStreams(combinedStreams);
    };

    unifiedStream().catch(console.error);
  }, [bugStream, gaStream]);

  /**
   * UI Functions
   */

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value.toLowerCase());
  };

  const filteredStreams = streams.filter((stream) => {
    return Object.values(stream).some((value) =>
      String(value).toLowerCase().includes(searchQuery)
    );
  });

  const toLocalReadableString = (date: {
    getTimezoneOffset: () => any;
    getTime: () => number;
  }) => {
    const offset = date.getTimezoneOffset();
    const adjustedDate = new Date(date.getTime() - offset * 60 * 1000);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    }).format(adjustedDate);
  };

  return (
    <Box width="100%" color="white">
      <Box>
        <Box p={3} py={4}>
          <Grid templateColumns="repeat(12, 1fr)" gap={2}>
            <GridItem colSpan={10}>
              <Input
                onChange={handleSearchChange}
                _placeholder={{
                  color: 'white',
                  fontSize: '14px',
                }}
                style={{
                  backgroundColor: '#202020',
                  color: 'white',
                  border: '1px solid #202020',
                  borderRadius: '5px',
                  padding: '10px',
                  marginBottom: '10px',
                }}
                placeholder="Search for data streams"
              />
            </GridItem>
            <GridItem colSpan={2}>
              <Popover placement="left-end" matchWidth isLazy trigger="hover">
                <PopoverTrigger>
                  <Button
                    style={{
                      background: 'black',
                      padding: 0,
                      alignItems: 'end',
                    }}
                  >
                    <Lottie
                      style={{
                        height: '50px',
                        marginTop: '-15px',
                      }}
                      animationData={Radar}
                      loop
                    />
                  </Button>
                </PopoverTrigger>
                <PopoverContent color="black">
                  <PopoverArrow />
                  <PopoverBody>
                    <Text>
                      This indicator shows that the data stream is currently
                      processing and capturing data.
                    </Text>
                  </PopoverBody>
                </PopoverContent>
              </Popover>
            </GridItem>
          </Grid>
          <Flex>
            <Popover placement="left-end" matchWidth isLazy trigger="hover">
              <PopoverTrigger>
                <Button
                  style={{
                    background: 'black',
                    fontSize: '11px',
                    borderRadius: '50px',
                    border: '1px solid #fff',
                    fontWeight: '500',
                    color: '#fff',
                    height: '30px',
                  }}
                >
                  {startDate ? toLocalReadableString(startDate) : ''} /{' '}
                  {endDate ? toLocalReadableString(endDate) : ''}
                  <Box ml={2}>
                    <CiCalendar size="15px" />
                  </Box>
                </Button>
              </PopoverTrigger>
              <PopoverContent color="black" width="100%">
                <PopoverArrow />
                <PopoverBody p={0}>
                  <DateRangePicker
                    onChange={(item) => {
                      setStartDate(item.selection.startDate as Date);
                      setEndDate(item.selection.endDate as Date);
                    }}
                    months={1}
                    editableDateInputs
                    moveRangeOnFirstSelection={false}
                    color="#000"
                    className="date-range-picker"
                    direction="vertical"
                    ranges={[
                      {
                        startDate: startDate || new Date(),
                        endDate: endDate || new Date(),
                        key: 'selection',
                      },
                    ]}
                  />
                </PopoverBody>
              </PopoverContent>
            </Popover>
          </Flex>
        </Box>
      </Box>

      <Box className="stream-list" overflowY="auto" maxH="88.2vh">
        {filteredStreams.length === 0 && (
          <Box px={10}>
            <Lottie
              style={{
                width: '150px',
                margin: 'auto',
                marginTop: '100%',
                display: 'block',
              }}
              animationData={Wave}
              loop
            />
            <Text fontSize="0.85rem" textAlign="center">
              Monitoring for Streams. You may add connects for additional data.
            </Text>
          </Box>
        )}
        {filteredStreams?.map((stream) => (
          <div key={stream.id} data-point={stream.id} data-type={stream.type}>
            {stream.type === 'bugs' && (
              <Box
                mb="2"
                px="4"
                py="2"
                borderBottom="1px solid #202020"
                transition="box-shadow 0.2s, transform 0.2s"
                willChange="transform"
              >
                <Grid templateColumns="repeat(12, 1fr)" gap={2}>
                  <GridItem colSpan={1} alignSelf="center">
                    <GoBug />
                  </GridItem>
                  <GridItem colSpan={8}>
                    <Flex direction="column" fontSize="13px">
                      <Text mb={1}>
                        {'message' in stream.object && stream.object.message}
                      </Text>
                      <Flex>
                        <Text fontSize={10}>
                          {'url' in stream.object && (
                            <Link
                              style={{ display: 'flex' }}
                              target="_blank"
                              to={stream.object.url}
                            >
                              <IoIosLink
                                style={{
                                  marginRight: '5px',
                                  alignItems: 'center',
                                }}
                              />
                              <strong> URL </strong>
                            </Link>
                          )}
                        </Text>
                        <Box
                          border="1px solid #fff"
                          px={3}
                          ml={3}
                          borderRadius="full"
                          fontSize={10}
                        >
                          Error Code:{' '}
                          {'error_code' in stream.object &&
                            stream.object.error_code}
                        </Box>
                      </Flex>
                      <Text mt={2} fontSize={10} color="#898989">
                        {'created_at' in stream.object &&
                          moment(stream.object.created_at).format('LLL')}
                      </Text>
                    </Flex>
                  </GridItem>
                </Grid>
              </Box>
            )}

            {stream.type === 'ga' && (
              <Box
                mb="2"
                px="4"
                py="2"
                borderBottom="1px solid #202020"
                transition="box-shadow 0.2s, transform 0.2s"
                willChange="transform"
              >
                <Grid templateColumns="repeat(12, 1fr)" gap={2}>
                  <GridItem colSpan={1} alignSelf="center">
                    <IoAnalyticsOutline />
                  </GridItem>
                  <GridItem colSpan={11}>
                    <SimpleGrid columns={4}>
                      <Box
                        display="flex"
                        flexDirection="column"
                        borderRight="1px solid  #292929"
                        marginRight="10px"
                      >
                        <Text fontSize={13}>Active</Text>
                        <Text>
                          {'active_users' in stream.object &&
                            stream.object.active_users}
                        </Text>
                      </Box>
                      <Box
                        display="flex"
                        flexDirection="column"
                        borderRight="1px solid  #292929"
                        marginRight="10px"
                      >
                        <Text fontSize={13}>New</Text>
                        <Text>
                          {'new_users' in stream.object &&
                            stream.object.new_users}
                        </Text>
                      </Box>
                      <Box
                        display="flex"
                        flexDirection="column"
                        borderRight="1px solid  #292929"
                        marginRight="10px"
                      >
                        <Text fontSize={13}>Sessions</Text>
                        <Text>
                          {'new_users' in stream.object &&
                            stream.object.sessions}
                        </Text>
                      </Box>
                      <Box display="flex" flexDirection="column">
                        <Text fontSize={13}>Bounce %</Text>
                        <Text>
                          {'new_users' in stream.object &&
                            stream.object.bounce_rate}
                        </Text>
                      </Box>
                    </SimpleGrid>
                    <Flex direction="column" fontSize="13px">
                      <Flex
                        mt={2}
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Text mt={2} fontSize={10} color="#898989">
                          {'date' in stream.object &&
                            moment(stream.date).format('LLL')}{' '}
                        </Text>
                        <Text mt={1} fontSize={10} color="#898989">
                          {getGAConnects.view_id.includes('properties/')}
                          <Image
                            src={GoogleAnalyticsIcon}
                            width="10px"
                            height="10px"
                            mr={3}
                          />
                        </Text>
                      </Flex>
                    </Flex>
                  </GridItem>
                </Grid>
              </Box>
            )}
          </div>
        ))}
      </Box>
    </Box>
  );
};

export default DataStreams;
