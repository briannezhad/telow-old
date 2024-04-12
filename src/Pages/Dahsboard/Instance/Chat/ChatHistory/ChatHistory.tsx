import { Box, Heading, Text } from '@chakra-ui/react';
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
      <Heading
        size="sm"
        color="white"
        display="flex"
        mb={3}
        alignItems="self-end"
      >
        <RiHistoryFill /> <Box ml={1}>Chats</Box>
      </Heading>
      {instance?.conversations?.map((conversation) => {
        if (!conversation.messages) return null;
        const randomMessage = JSON.parse(
          conversation.messages as unknown as string
        )[
          Math.floor(
            Math.random() *
              JSON.parse(conversation.messages as unknown as string).length
          )
        ];

        let displayMessage = 'No message';
        if (randomMessage && randomMessage.message) {
          const words = randomMessage.message.split(' ');
          displayMessage =
            words.length > 5
              ? `${words.slice(0, 4).join(' ')}...`
              : randomMessage.message;
        }
        return (
          <Box
            key={conversation.id}
            color="white"
            mt={2}
            fontSize={15}
            background="#1f1f1f"
            p={3}
            borderRadius={7}
          >
            {conversation.created_at
              ? moment(conversation.created_at).fromNow()
              : 'just now'}{' '}
            - {displayMessage}
            <Text fontSize={10} color="#929292">
              {conversation.created_at &&
                moment(conversation.created_at).format('ddd, MMMM Do, YYYY')}
            </Text>
          </Box>
        );
      })}
    </Box>
  );
};

export default ChatHistory;
