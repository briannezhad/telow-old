import React, { FC, useCallback, useEffect, useRef, useState } from 'react';
import '@chatscope/chat-ui-kit-styles/dist/default/styles.min.css';
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
  MessageModel,
  TypingIndicator,
  Avatar,
} from '@chatscope/chat-ui-kit-react';
import './Chat.scss';
import { Box, Button, Grid, GridItem } from '@chakra-ui/react';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { MessageDirection } from '@chatscope/chat-ui-kit-react/src/types/unions';
import moment from 'moment';
import { IoAdd } from 'react-icons/io5';
import TelowLogoGreen from '@assets/images/square-icon-logo-green-background.jpg';
/* eslint-disable */
import { ChatOllama } from '@langchain/community/chat_models/ollama';
import { OllamaFunctions } from 'langchain/experimental/chat_models/ollama_functions';
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from '@langchain/core/prompts';
import { AIMessage, HumanMessage } from '@langchain/core/messages';
/* eslint-enable */
import { useMutation } from '@apollo/client';
import { Instances } from '../../../../API/Model/InstancesModel';
import MarkdownRenderer from './Includes/Markdown/Markdown';
import { GetInstancesQuery } from '../../../../API/GraphQL/InstancesGraphQL';
import {
  CreateConversationQuery,
  UpdateConversationMessageQuery,
} from '../../../../API/GraphQL/ConversationsGraphQL';
import { Conversation } from '../../../../API/Model/Converations';
import Prompts from './Includes/Prompts';
import Instance from './Includes/AI:Tools/Instance';
import GA from './Includes/AI:Tools/GA';
import None from './Includes/AI:Tools/None';
import useGetSingleInstance from './Includes/AI:Functions/Instance';

interface ChatProps {
  instance: Instances | undefined;
}

const Chat: FC<ChatProps> = ({ instance }) => {
  const placeholderMessage: MessageModel = {
    position: 'single',
    message: 'Welcome to Telow chat! How can we assist you today?',
    sender: 'Telow',
    sentTime: String(Date.now()),
    direction: 'incoming', // Assuming 'Telow' is the sender
  };
  const [messages, setMessages] = useState<MessageModel[]>([]);
  const [chatHistory, setChatHistory] = useState<AIMessage[] | HumanMessage>(
    []
  );
  const [isTyping, setIsTyping] = useState(false);
  const [createNewConversation] = useMutation(CreateConversationQuery);
  const [updateConversation] = useMutation(UpdateConversationMessageQuery);
  const [activeConversation, setActiveConversation] = useState<Conversation>();
  const [conversation, setConversation] = useState<Conversation>();
  const { user } = useAuthorizer();
  const messageListRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps

  /**
   * Function Init
   */

  const getSingleInstance = useGetSingleInstance(instance?.id as string);

  /**
   * Ollama and Langchain
   */

  const functions = [None(), Instance(), GA()];

  const functionalModel = new OllamaFunctions({
    temperature: 0.001,
    baseUrl: import.meta.env.VITE_OLLAMA_HOST as string,
    model: 'wizardlm2:7b-q5_K_M',
  }).bind({
    functions,
  });

  const contextualChatModel = new ChatOllama({
    baseUrl: import.meta.env.VITE_OLLAMA_HOST as string,
    model: 'wizardlm2:7b-q5_K_M',
  });

  const prompt = ChatPromptTemplate.fromMessages([
    ['system', Prompts()],
    ['system', 'Return none function if no function is found.'],
    new MessagesPlaceholder('chatHistory'),
    ['human', '{input}'],
  ]);

  const promptWithTool = ChatPromptTemplate.fromMessages([
    ['system', Prompts()],
    new MessagesPlaceholder('chatHistory'),
    ['human', '{functionResponse}'],
    ['human', '{input}'],
  ]);

  const telowFunc = prompt.pipe(functionalModel);
  const telowContext = prompt.pipe(contextualChatModel);
  const telowContextWithTool = promptWithTool.pipe(contextualChatModel);

  /**
   * Conversation
   */

  const hasCreatedConversation = useRef(false);
  /* eslint-disable */
  const createConversation = async (_instance: Instances) => {
    if (!_instance) return;
    hasCreatedConversation.current = true;
    setMessages([]);

    try {
      const response = await createNewConversation({
        variables: {
          messages: JSON.stringify([]),
          instance_id: _instance.id,
          user_id: user?.id,
        },
        refetchQueries: [{ query: GetInstancesQuery }],
      });

      setConversation(response.data.insert_conversations.returning[0]);
    } catch (error) {
      console.error('Error creating conversation:', error);
    }
  };
  /* eslint-enable */

  const initConversation = useCallback(async () => {
    if (instance?.conversations && instance.conversations.length > 0) {
      const sortedConversations = [...instance.conversations].sort((a, b) => {
        return (
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      });

      const lastConversation = sortedConversations[0];
      setActiveConversation(lastConversation);
    } else if (!conversation && !hasCreatedConversation.current) {
      if (instance) createConversation(instance);
    }
  }, [conversation, createConversation, instance]);

  useEffect(() => {
    if (instance) {
      initConversation();
    }
  }, [initConversation, instance]);

  /**
   * Messaging
   */

  useEffect(() => {
    try {
      const JSONMessages = JSON.parse(
        (activeConversation?.messages as unknown as string) || '[]'
      );
      setMessages(JSONMessages);
      if (JSONMessages.length > 0) {
        const createChatHistory: AIMessage[] | HumanMessage = [];
        JSONMessages?.forEach((msg: { sender: string; message: string }) => {
          if (msg.sender === 'user') {
            createChatHistory.push(
              new HumanMessage(msg.message || 'user message not found.')
            );
          }

          if (msg.sender === 'assistant') {
            createChatHistory.push(
              new AIMessage(msg.message || 'assistant message not found.')
            );
          }
        });
        setChatHistory(createChatHistory);
      }
    } catch (error) {
      console.error('Error parsing messages:', error);
    }
  }, [activeConversation]);

  const handleSend = async (message: string) => {
    setIsTyping(true);
    const newMessage: MessageModel = {
      position: 'last',
      message,
      sender: 'user',
      sentTime: String(Number(Date.now())),
      direction: 'outgoing' as MessageDirection,
    };

    setMessages([...messages, newMessage]);

    try {
      await telowFunc
        .invoke({
          input: message,
          chatHistory,
        })
        .then(async (response) => {
          const functionName = response.additional_kwargs.function_call?.name;

          console.log(response.additional_kwargs.function_call?.name);
          console.log(response.additional_kwargs.function_call?.arguments);

          /**
           * Function Callings from user Input
           */

          if (functionName === 'instance') {
            await getSingleInstance.then(async (instanceInformation) => {
              if (instanceInformation) {
                await telowContextWithTool
                  .invoke({
                    input: message,
                    chatHistory,
                    functionResponse: instanceInformation,
                  })
                  .then(async (contextualResponse) => {
                    if (contextualResponse && contextualResponse.content) {
                      const newAIMessage: MessageModel = {
                        message: contextualResponse.content as string,
                        sender: 'assistant',
                        sentTime: String(Date.now()),
                        direction: 'incoming' as MessageDirection,
                        position: 'last',
                      };
                      const combinedMessages: MessageModel[] = [
                        ...messages,
                        newMessage,
                        newAIMessage,
                      ];
                      setMessages(combinedMessages);
                      setIsTyping(false);
                      const messagesJson = JSON.stringify(combinedMessages);
                      await updateConversation({
                        variables: {
                          id: activeConversation!.id,
                          messages: messagesJson,
                          instance_id: instance?.id,
                          user_id: user?.id,
                        },
                        refetchQueries: [{ query: GetInstancesQuery }],
                      });
                    }
                  });
              }
            });
          }

          if (functionName === 'none') {
            await telowContext
              .invoke({
                input: message,
                chatHistory,
              })
              .then(async (contextualResponse) => {
                if (contextualResponse && contextualResponse.content) {
                  const newAIMessage: MessageModel = {
                    message: contextualResponse.content as string,
                    sender: 'assistant',
                    sentTime: String(Date.now()),
                    direction: 'incoming' as MessageDirection,
                    position: 'last',
                  };
                  const combinedMessages: MessageModel[] = [
                    ...messages,
                    newMessage,
                    newAIMessage,
                  ];
                  setMessages(combinedMessages);
                  setIsTyping(false);
                  const messagesJson = JSON.stringify(combinedMessages);
                  await updateConversation({
                    variables: {
                      id: activeConversation!.id,
                      messages: messagesJson,
                      instance_id: instance?.id,
                      user_id: user?.id,
                    },
                    refetchQueries: [{ query: GetInstancesQuery }],
                  });
                }
              });
          }
        });
    } catch (error: unknown) {
      console.error(error);
      setIsTyping(false);
    }
  };

  /**
   * Chat UI
   */

  useEffect(() => {
    if (messageListRef.current) {
      const messageListElement = messageListRef.current;
      messageListElement.scrollTop = messageListElement.scrollHeight;
    }
  }, [messages]);

  return (
    <Grid templateColumns="repeat(12, 1fr)">
      <GridItem colSpan={12}>
        <MainContainer className="main-container">
          <ChatContainer>
            <MessageList
              ref={messageListRef}
              autoScrollToBottom
              autoScrollToBottomOnMount
              id="message-list"
              className="message-list-custom"
              scrollBehavior="auto"
              typingIndicator={isTyping ? <TypingIndicator content="" /> : null}
            >
              <Message
                key={placeholderMessage.sentTime}
                model={placeholderMessage}
              >
                <Avatar size="sm" src={TelowLogoGreen} name="Telow" />
                <Message.CustomContent>
                  {placeholderMessage.message}
                </Message.CustomContent>
              </Message>
              {messages &&
                messages.map((message: MessageModel) => {
                  return (
                    <Message
                      key={`${message.sentTime}-${message.sender}`}
                      model={{
                        sentTime: message.sentTime,
                        sender: message.sender,
                        direction: message.direction,
                        position: message.position,
                      }}
                    >
                      {message.direction === 'incoming' ? (
                        <Avatar size="sm" src={TelowLogoGreen} name="Telow" />
                      ) : (
                        <Avatar
                          size="sm"
                          src={user?.picture ? user?.picture : ''}
                          name={user?.given_name ? user?.given_name : ''}
                        />
                      )}

                      <Message.CustomContent>
                        <MarkdownRenderer
                          markdownText={message.message ? message.message : ''}
                        />
                      </Message.CustomContent>
                      <Message.Footer>
                        {message.sentTime
                          ? moment(Number(message.sentTime)).fromNow()
                          : 'just now'}
                        <Box ml={2}>
                          {message.sender !== user?.id && 'Telow'}
                        </Box>
                      </Message.Footer>
                    </Message>
                  );
                })}
            </MessageList>
            <MessageInput
              attachButton={false}
              style={{
                fontSize: '14px',
                paddingBottom: '40px',
              }}
              placeholder={`Hi ${user?.given_name}, How can I help you in regard to ${instance!.domain}?`}
              onSend={handleSend}
            />
          </ChatContainer>
          <Button
            color="white"
            position="absolute"
            right={5}
            top={5}
            borderRadius="full"
            background="#262626"
            zIndex={1}
            _hover={{ background: '#292929' }}
            onClick={() => {
              if (instance) {
                /**
                 * Create New Chat Thread
                 */
              } else {
                console.error('Instance is undefined or not selected.');
              }
            }}
          >
            <IoAdd size={15} />
          </Button>
        </MainContainer>
      </GridItem>
    </Grid>
  );
};

export default Chat;
