import React, { FC, useCallback, useEffect, useRef, useState } from 'react';
import '@chatscope/chat-ui-kit-styles/dist/default/styles.min.css';
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageModel,
  TypingIndicator,
  Avatar,
} from '@chatscope/chat-ui-kit-react';
// eslint-disable-next-line import/no-extraneous-dependencies
import {
  Mention,
  MentionSearchEvent,
  MentionItemTemplateOptions,
} from 'primereact/mention';
// eslint-disable-next-line import/no-extraneous-dependencies
import { Chip } from 'primereact/chip';
// eslint-disable-next-line import/no-extraneous-dependencies
import { Button as PrimeButton } from 'primereact/button';
// eslint-disable-next-line import/no-extraneous-dependencies
import './Chat.scss';
import { Box, Button, Grid, GridItem, Image, useToast } from '@chakra-ui/react';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { MessageDirection } from '@chatscope/chat-ui-kit-react/src/types/unions';
import { PiMagicWandThin } from 'react-icons/pi';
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
// eslint-disable-next-line import/no-extraneous-dependencies
import GoogleAnalyticsIcon from '@assets/thirdparty/google-analytics.svg';
import WooCommerceIcon from '@assets/thirdparty/WooCommerce.svg';
import GoogleSearchConsoleIcon from '@assets/thirdparty/google-search-console.svg';
import { CiCircleChevRight } from 'react-icons/ci';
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
    direction: 'incoming',
  };
  const toast = useToast();
  const [messages, setMessages] = useState<MessageModel[]>([]);
  const [chatHistory, setChatHistory] = useState<BaseMessage[]>([]);
  const [aiState, setAiState] = useState<string>('');
  const [streamedMessage, setStreamedMessage] = useState<string>('');
  const [isTyping, setIsTyping] = useState(false);
  const [createNewConversation] = useMutation(CreateConversationQuery);
  const [updateConversation] = useMutation(UpdateConversationMessageQuery);
  const [activeConversation, setActiveConversation] = useState<Conversation>();
  const [conversation, setConversation] = useState<Conversation>();
  const { user, token } = useAuthorizer();
  const messageListRef = useRef<HTMLDivElement>(null);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [multipleSuggestions, setMultipleSuggestions] = useState<
    { connect: string; image: string }[]
  >([]);

  const connects = [
    { connect: 'Instance', image: TelowLogoGreen, handler: 'instance' },
    { connect: 'WooCommerce', image: WooCommerceIcon, handler: 'woocommerce' },
    {
      connect: 'Google Search Console',
      image: GoogleSearchConsoleIcon,
      handler: 'google_search_console',
    },
    {
      connect: 'Google Analytics',
      image: GoogleAnalyticsIcon,
      handler: 'google_analytics',
    },
  ];

  const gaConnect = useGetGAConnect(instance!.id);
  const wooCommerceConnect = useGetWooCommerceConnect(instance!.id);
  const googleSearchConsoleConnect = useGetGoogleSearchConsole(instance!.id);

  // eslint-disable-next-line react-hooks/exhaustive-deps

  /**
   * OpenAI & Langchain
   */

  const model = new ChatOpenAI({
    openAIApiKey: import.meta.env.VITE_OPENAI_API_KEY as string,
    model: import.meta.env.VIRE_OPENAI_MODEL as string,
    streaming: true,
    temperature: 0,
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

  const openAIWithFunction = model.bind({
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
    returnIntermediateSteps: true,
    agent: runnableAgent,
    tools,
  }).withConfig({
    runName: 'Telow',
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
    if (!message) return;
    setInputMessage('');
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
      const stream = await telow.streamEvents(
        {
          input: message,
          chat_history: chatHistory,
        },
        { version: 'v1' }
      );

      let incomingMessage = '';

      // eslint-disable-next-line no-restricted-syntax
      for await (const event of stream) {
        const eventType = event.event;
        if (eventType === 'on_chain_start') {
          if (event.name === 'Telow') {
            setAiState('Working on it...');
          }
        } else if (eventType === 'on_chain_end') {
          if (event.name === 'Telow') {
            setAiState('Done');
            setIsTyping(false);
            const newAIMessage: MessageModel = {
              message: incomingMessage,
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
            setStreamedMessage('');
          }
        } else if (eventType === 'on_llm_stream') {
          const content = event.data?.chunk?.message?.content;
          if (content !== undefined && content !== '') {
            incomingMessage += content; // Append new content chunk to the incoming message
            setStreamedMessage(incomingMessage); // Update state with the new content
          }
        } else if (eventType === 'on_tool_start') {
          setAiState(
            `Retrieving data from ${connects.filter((suggestions) => suggestions.handler === event.name).map((suggestion) => suggestion.connect)}...`
          );
        } else if (eventType === 'on_tool_end') {
          setAiState(
            `Retrieved ${connects.filter((suggestions) => suggestions.handler === event.name).map((suggestion) => suggestion.connect)} data...`
          );
        }
      }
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

  /**
   * Mention
   */
  const onMultipleSearch = (event: MentionSearchEvent) => {
    const { trigger } = event;
    if (trigger === '@') {
      setTimeout(() => {
        const { query } = event;
        let suggestions;

        if (!query.trim().length) {
          suggestions = [...connects];
        } else {
          suggestions = connects.filter((tag) => {
            return tag.connect.toLowerCase().startsWith(query.toLowerCase());
          });
        }

        setMultipleSuggestions(
          suggestions.map((suggestion) => {
            return {
              connect: suggestion.connect,
              image: suggestion.image,
            };
          })
        );
      }, 250);
    }
  };

  const connectMentionTemplate = (suggestion: {
    connect: string;
    image: string;
  }) => {
    return (
      <Box style={{ display: 'flex', fontFamily: 'graphie', fontWeight: 600 }}>
        <Image src={suggestion.image} width="20px" height="20px" mr={3} />
        <span className="flex flex-column ml-2">
          <small
            style={{ fontSize: '1rem', color: 'var(--text-color-secondary)' }}
          >
            {suggestion.connect}
          </small>
        </span>
      </Box>
    );
  };

  const multipleItemTemplate = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    suggestion: any,
    options: MentionItemTemplateOptions
  ) => {
    const { trigger } = options;
    if (trigger === '@') {
      return connectMentionTemplate(suggestion);
    }

    return null;
  };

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
              typingIndicator={
                isTyping ? <TypingIndicator content={aiState} /> : null
              }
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
              {messages.map((message: MessageModel) => (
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
                    <ChatMessageRenderer message={message.message || ''} />
                  </Message.CustomContent>
                  <Message.Footer />
                </Message>
              ))}
              {streamedMessage && (
                <Message
                  className="custom-incoming"
                  key="streaming-message"
                  model={{
                    sentTime: String(Date.now()),
                    sender: 'Telow',
                    direction: 'incoming',
                    position: 'single',
                  }}
                >
                  <Message.CustomContent>
                    <Avatar size="md" src={TelowLogoGreen} name="Telow" />
                    <ChatMessageRenderer message={streamedMessage} />
                  </Message.CustomContent>
                  <Message.Footer />
                </Message>
              )}
            </MessageList>
          </ChatContainer>
          <Button
            border="1px solid #ccc"
            right={5}
            top={5}
            position="absolute"
            display="flex"
            bg="none"
            onClick={() => {
              if (instance) {
                if (messages.length > 0) {
                  createConversation(instance);
                } else {
                  toast({
                    position: 'top-right',
                    title: 'New chat is already open.',
                    status: 'info',
                    duration: 3000,
                    isClosable: true,
                  });
                }
              } else {
                console.error('Instance is undefined or not selected.');
              }
            }}
          >
            <PiMagicWandThin size={20} style={{ marginRight: '5px' }} /> New
            Chat
          </Button>
        </MainContainer>
        <Box display="flex" flexWrap="initial" gap={2}>
          <Chip label="Action" />
          <Chip label="Comedy" />
          <Chip label="Mystery" />
        </Box>

        <Box display="flex" alignItems="center">
          <Mention
            panelClassName="mentions-panel-custom"
            panelStyle={{}}
            onKeyDown={(event: React.KeyboardEvent<HTMLTextAreaElement>) => {
              if (event.key === 'Enter' && !overlayVisible) {
                event.preventDefault();
                handleSend(inputMessage);
              }
            }}
            style={{ fontFamily: 'graphie', fontWeight: 600 }}
            className="mentions-input-custom"
            value={inputMessage}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setInputMessage(e.target.value)
            }
            trigger={['@']}
            suggestions={multipleSuggestions}
            onSearch={(e) => {
              onMultipleSearch(e);
            }}
            onShow={() => {
              setOverlayVisible(true);
            }}
            onHide={() => {
              setOverlayVisible(false);
            }}
            field={['connect']}
            placeholder="Ask or search for anything. Use @ to tag a connect."
            itemTemplate={multipleItemTemplate}
          />
          <PrimeButton
            icon="pi pi-check"
            rounded
            aria-label="Filter"
            style={{
              height: '50px',
              width: '50px',
              border: '1px solid #ccc',
              background: !inputMessage ? '#f7f8f9' : '#000',
              color: !inputMessage ? '#000' : '#fff',
              transition: 'all 0.3s',
            }}
            onClick={() => handleSend(inputMessage)}
            disabled={!inputMessage}
          >
            <CiCircleChevRight style={{ margin: 'auto' }} size={20} />
          </PrimeButton>
        </Box>
      </GridItem>
    </Grid>
  );
};

export default Chat;
