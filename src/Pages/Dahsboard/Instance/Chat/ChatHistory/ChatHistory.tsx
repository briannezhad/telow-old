import { Box, Heading } from '@chakra-ui/react';
import React, { FC } from 'react';
import { RiHistoryFill } from 'react-icons/ri';
import moment from 'moment';
import { Instances } from '../../../../../API/Model/InstancesModel';

interface HistoryProps {
  instance: Instances | null;
}

const ChatHistory: FC<HistoryProps> = ({ instance }) => {
  return (
    <Box p="15px" background="#000" textAlign="left">
      <Heading size="sm" color="white" display="flex" alignItems="self-end">
        <RiHistoryFill /> <Box ml={1}>Chats</Box>
      </Heading>
      {instance?.openai_assistants?.map((assistant) => {
        return (
          <Box key={assistant.id} color="white" mt={2} fontSize={15}>
            {assistant.created_at
              ? moment(assistant.created_at).fromNow()
              : 'just now'}
          </Box>
        );
      })}
    </Box>
  );
};

export default ChatHistory;
