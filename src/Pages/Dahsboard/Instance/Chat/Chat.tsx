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
import { IoAdd } from 'react-icons/io5';
import TelowLogoGreen from '@assets/images/square-icon-logo-green-background.jpg';
/* eslint-disable */
import { ChatOpenAI } from '@langchain/openai';
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from '@langchain/core/prompts';
import { AIMessage, HumanMessage, BaseMessage } from '@langchain/core/messages';
import { convertToOpenAIFunction } from '@langchain/core/utils/function_calling';
import { RunnableSequence } from '@langchain/core/runnables';
import { AgentExecutor, type AgentStep } from 'langchain/agents';

import { formatToOpenAIFunctionMessages } from 'langchain/agents/format_scratchpad';
import { OpenAIFunctionsAgentOutputParser } from 'langchain/agents/openai/output_parser';
/* eslint-enable */
import { useMutation } from '@apollo/client';
import { Instances } from '../../../../API/Model/InstancesModel';
import ChatMessageRenderer from './Includes/ChatMessageRenderer/ChatMessageRenderer';

import { GetInstancesQuery } from '../../../../API/GraphQL/InstancesGraphQL';
import {
  CreateConversationQuery,
  UpdateConversationMessageQuery,
} from '../../../../API/GraphQL/ConversationsGraphQL';
import { Conversation } from '../../../../API/Model/Converations';
import Prompts from './Includes/Prompts';
import InstanceTool from './Includes/Tools/InstanceTool';
import GoogleAnalyticsTool from './Includes/Tools/GoogleAnalyticsTool';
import WooCommerceTool from './Includes/Tools/WooCommerceTool';
import { useGetGAConnect } from '../../../../API/Hooks/Connects/GAHook';
import { useGetWooCommerceConnect } from '../../../../API/Hooks/Connects/WooCommerceHook';
import { useGetGoogleSearchConsole } from '../../../../API/Hooks/Connects/GoogleSearchConsoleHook';
import GoogleSearchConsoleTool from './Includes/Tools/GoogleSearchConsoleTool';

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
  const [chatHistory, setChatHistory] = useState<BaseMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [createNewConversation] = useMutation(CreateConversationQuery);
  const [updateConversation] = useMutation(UpdateConversationMessageQuery);
  const [activeConversation, setActiveConversation] = useState<Conversation>();
  const [conversation, setConversation] = useState<Conversation>();
  const { user, token } = useAuthorizer();
  const messageListRef = useRef<HTMLDivElement>(null);
  const gaConnect = useGetGAConnect(instance!.id);
  const wooCommerceConnect = useGetWooCommerceConnect(instance!.id);
  const googleSearchConsoleConnect = useGetGoogleSearchConsole(instance!.id);

  // eslint-disable-next-line react-hooks/exhaustive-deps

  /**
   * OpenAI & Langchain
   */

  const openai = new ChatOpenAI({
    openAIApiKey: import.meta.env.VITE_OPENAI_API_KEY as string,
    model: import.meta.env.VIRE_OPENAI_MODEL as string,
    temperature: 0.001,
  });

  const tools = [
    InstanceTool(instance?.id as string, token?.id_token as string),
    GoogleAnalyticsTool(gaConnect),
    WooCommerceTool(wooCommerceConnect),
    GoogleSearchConsoleTool(googleSearchConsoleConnect),
  ];

  const prompt = ChatPromptTemplate.fromMessages([
    ['system', Prompts()],
    new MessagesPlaceholder('chat_history'),
    ['human', '{input}'],
    new MessagesPlaceholder('agent_scratchpad'),
  ]);

  const openAIWithFunction = openai.bind({
    functions: tools.map((tool) => convertToOpenAIFunction(tool)),
  });

  const runnableAgent = RunnableSequence.from([
    {
      input: (i) => i.input,
      agent_scratchpad: (i) => formatToOpenAIFunctionMessages(i.steps),
      chat_history: (i) => i.chat_history,
    },
    prompt,
    openAIWithFunction,
    new OpenAIFunctionsAgentOutputParser(),
  ]);

  const telow = AgentExecutor.fromAgentAndTools({
    agent: runnableAgent,
    tools,
  });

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

  const handlePaste = (event: React.ClipboardEvent) => {
    event.preventDefault();
    const pastedData = event.clipboardData.getData('text/plain');
    document.execCommand('insertText', false, pastedData);
  };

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
      setChatHistory([]);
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
      await telow
        .invoke({
          input: message,
          chat_history: chatHistory,
        })
        .then(async (response) => {
          /**
           * Function Callings from user Input
           */

          if (response && response.output) {
            const newAIMessage: MessageModel = {
              message: response.output as string,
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
                <Message.CustomContent>
                  <Avatar size="md" src={TelowLogoGreen} name="Telow" />
                  <Box style={{ alignContent: 'center' }}>
                    {placeholderMessage.message}
                  </Box>
                </Message.CustomContent>
              </Message>
              {messages &&
                messages.map((message: MessageModel) => {
                  return (
                    <Message
                      className={
                        message.direction === 'incoming'
                          ? 'custom-incoming'
                          : 'custom-outgoing'
                      }
                      key={`${message.sentTime}-${message.sender}`}
                      model={{
                        sentTime: message.sentTime,
                        sender: message.sender,
                        direction: 'incoming',
                        position: message.position,
                      }}
                    >
                      <Message.CustomContent>
                        {message.direction === 'incoming' ? (
                          <Avatar size="md" src={TelowLogoGreen} name="Telow" />
                        ) : (
                          <Avatar
                            size="md"
                            src={user?.picture ? user?.picture : ''}
                            name={user?.given_name ? user?.given_name : ''}
                          />
                        )}
                        <ChatMessageRenderer
                          message={message.message ? message.message : ''}
                        />
                      </Message.CustomContent>
                      <Message.Footer />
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
              placeholder={`How can I help you ${user?.given_name}?`}
              onSend={handleSend}
              onPaste={handlePaste}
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
