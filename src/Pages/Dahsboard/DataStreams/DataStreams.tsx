/* eslint-disable no-underscore-dangle */
import { Box, Flex, Grid, GridItem, Input, Text } from '@chakra-ui/react';
import { FC, useEffect, useState } from 'react';
import moment from 'moment';
import { GoBug } from 'react-icons/go';
import { Link } from 'react-router-dom';
import { IoIosLink } from 'react-icons/io';
import { Bug } from '../../../API/Model/BugsModel';
import './DataStreams.scss';
import { useBugSteam } from '../../../API/Hooks/BugsHook';

interface DataStreamsProps {
  instanceId: string;
}

const DataStreams: FC<DataStreamsProps> = ({ instanceId }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [streams, setStreams] = useState<Bug[]>([]);
  const bugStream = useBugSteam(instanceId);

  useEffect(() => {
    if (bugStream) {
      setStreams(bugStream);
      console.log('bugStream', bugStream);
    }
  }, [bugStream, streams]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value.toLowerCase());
  };

  const filteredStreams = streams.filter((stream) => {
    return Object.values(stream).some((value) =>
      String(value).toLowerCase().includes(searchQuery)
    );
  });

  return (
    <Box width="100%" color="white">
      <Box p={3}>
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
      </Box>
      <Box className="stream-list" overflowY="auto" maxH="96.2vh">
        {filteredStreams?.map((stream) => (
          <Box
            key={stream.id}
            data-point={stream.id}
            data-type={stream.__typename}
          >
            {stream.__typename === 'bugs' && (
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
                      <Text mb={1}>{stream.message}</Text>
                      <Flex>
                        <Text fontSize={10}>
                          <Link
                            style={{ display: 'flex' }}
                            target="_blank"
                            to={stream.url}
                          >
                            <IoIosLink
                              style={{
                                marginRight: '5px',
                                alignItems: 'center',
                              }}
                            />
                            <strong> URL </strong>
                          </Link>
                        </Text>
                        <Box
                          border="1px solid #fff"
                          px={3}
                          ml={3}
                          borderRadius="full"
                          fontSize={10}
                        >
                          Error Code: {stream.error_code}
                        </Box>
                      </Flex>
                      <Text mt={2} fontSize={10} color="#898989">
                        {moment(stream.created_at).format('LLL')}
                      </Text>
                    </Flex>
                  </GridItem>
                </Grid>
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default DataStreams;
