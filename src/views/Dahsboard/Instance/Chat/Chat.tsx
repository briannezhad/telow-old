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
import { Button as PrimeButton } from 'primereact/button';
// eslint-disable-next-line import/no-extraneous-dependencies
import './Chat.scss';
import {
  Box,
  Button,
  Grid,
  GridItem,
  Image,
  useToast,
  Text,
  Tag,
  TagLabel,
  Avatar as ChakraAvatar,
  TagCloseButton,
} from '@chakra-ui/react';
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
import { RunnableSequence, RunnableMap } from '@langchain/core/runnables';
import { AgentExecutor, type AgentStep } from 'langchain/agents';
import { formatToOpenAIFunctionMessages } from 'langchain/agents/format_scratchpad';
import { OpenAIFunctionsAgentOutputParser } from 'langchain/agents/openai/output_parser';
import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';
import { Document } from 'langchain/document';
import { formatDocumentsAsString } from 'langchain/util/document';
import { OpenAIEmbeddings } from '@langchain/openai';
import { MemoryVectorStore } from 'langchain/vectorstores/memory';
/* eslint-enable */
import { useMutation } from '@apollo/client';
// eslint-disable-next-line import/no-extraneous-dependencies
import GoogleAnalyticsIcon from '@assets/thirdparty/google-analytics.svg';
import WooCommerceIcon from '@assets/thirdparty/WooCommerce.svg';
import GoogleSearchConsoleIcon from '@assets/thirdparty/google-search-console.svg';
import GoogleDriveIcon from '@assets/thirdparty/google-drive.svg';
import { CiCircleChevRight } from 'react-icons/ci';
import axios from 'axios';
import * as XLSX from 'xlsx';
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
import { useGetGoogleDrive } from '../../../../API/Hooks/Connects/GoogleDriveHook';
import GoogleSearchConsoleTool from './Includes/Tools/GoogleSearchConsoleTool';
import { BlobLoader } from './Includes/BlobLoader';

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
  const [isAIAction, setIsAIAction] = useState(false);
  const [createNewConversation] = useMutation(CreateConversationQuery);
  const [updateConversation] = useMutation(UpdateConversationMessageQuery);
  const [activeConversation, setActiveConversation] = useState<Conversation>();
  const [conversation, setConversation] = useState<Conversation>();
  const { user, token } = useAuthorizer();
  const messageListRef = useRef<HTMLDivElement>(null);
  const [inputMessage, setInputMessage] = useState<string>('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [docLoaders, setDocLoaders] = useState<Document<Record<string, any>>[]>(
    []
  );
  const [vectorStore, setVectorStore] = useState<MemoryVectorStore | null>(
    null
  );
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [multipleSuggestions, setMultipleSuggestions] = useState<
    { connect: string; image: string; data?: never }[]
  >([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedMentions, setSelectedMentions] = useState<any[]>([]);
  const [googleAccessToken, setGoogleAccessToken] = useState(null);
  const [googleTokenExpiry, setGoogleTokenExpiry] = useState<number>(0);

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
  const googleDriveConnect = useGetGoogleDrive(instance!.id);

  /**
   * OpenAI & Langchain
   */

  const model = new ChatOpenAI({
    openAIApiKey: import.meta.env.VITE_OPENAI_API_KEY as string,
    model: import.meta.env.VITE_OPENAI_MODEL as string,
    streaming: true,
    temperature: 0,
  });

  useEffect(() => {
    const storeInVector = async () => {
      const vectorEmbeddings = await MemoryVectorStore.fromDocuments(
        docLoaders,
        new OpenAIEmbeddings({
          stripNewLines: false,
          openAIApiKey: import.meta.env.VITE_OPENAI_API_KEY as string,
        })
      );
      setVectorStore(vectorEmbeddings);
    };
    storeInVector();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docLoaders]);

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
    ['human', '{fileNames}{files}'],
    new MessagesPlaceholder('agent_scratchpad'),
  ]);

  const openAIWithFunction = model.bind({
    functions: tools.map((tool) => convertToOpenAIFunction(tool)),
  });

  const retriever = vectorStore?.asRetriever();

  const runnableAgent = RunnableSequence.from([
    {
      input: (i) => i.input,
      files: (i: { input: string }, callbacks) => {
        const retrieverAndFormatter = retriever?.pipe(formatDocumentsAsString);
        return retrieverAndFormatter?.invoke(i.input, callbacks);
      },
      fileNames: (i) => i.fileNames,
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
   * Google API
   * @returns
   */

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const googleRefreshToken = async () => {
    const refreshToken = googleDriveConnect?.refresh_token;

    if (!refreshToken) {
      throw new Error('Refresh token is undefined');
    }

    const params = new URLSearchParams({
      client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
      client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    });

    try {
      const response = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      });

      const data = await response.json();
      if (data.access_token) {
        return {
          accessToken: data.access_token,
          expiryTime: Date.now() + data.expires_in * 1000, // Calculate expiry time
        };
      }
      throw new Error('Failed to refresh token');
    } catch (error) {
      console.error('Error refreshing token:', error);
      throw error;
    }
  };

  useEffect(() => {
    const initializeToken = async () => {
      try {
        const { accessToken, expiryTime } = await googleRefreshToken();
        setGoogleAccessToken(accessToken);
        setGoogleTokenExpiry(expiryTime);
      } catch (error) {
        console.error('Error initializing token:', error);
      }
    };

    if (googleDriveConnect) {
      initializeToken();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getValidAccessToken = async () => {
    if (!googleAccessToken || Date.now() >= googleTokenExpiry) {
      try {
        const { accessToken, expiryTime } = await googleRefreshToken();
        setGoogleAccessToken(accessToken);
        setGoogleTokenExpiry(expiryTime);
        return accessToken;
      } catch (error) {
        console.error('Error refreshing token:', error);
        throw error;
      }
    }
    return googleAccessToken;
  };

  const getGoogleDriveFileAsBufferAndReturnChunk = async (
    accessToken: string,
    fileId: string,
    fileName: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ): Promise<Document<Record<string, any>>[]> => {
    const response = await axios.get(
      `https://www.googleapis.com/drive/v3/files/${fileId}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params: {
          alt: 'media',
        },
        responseType: 'blob',
      }
    );

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);
          const blob = new Blob([JSON.stringify(jsonData)]);
          const newBlob = new BlobLoader(blob, {
            splitPages: true,
            parsedItemSeparator: '\n\n',
          });
          const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 0,
          });

          const documents = await newBlob.parse({ file: fileName });
          const docs = await splitter.splitDocuments(documents);
          resolve(docs);
          setIsAIAction(false);
        } catch (error) {
          setIsAIAction(false);
          reject(error);
        }
      };
      reader.onerror = (error) => {
        reject(error);
      };
      reader.readAsArrayBuffer(response.data);
    });
  };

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
    setIsAIAction(true);
    const newMessage: MessageModel = {
      position: 'last',
      message: `${message} <<<${JSON.stringify(selectedMentions)}>>>`,
      sender: 'user',
      sentTime: String(Number(Date.now())),
      direction: 'outgoing' as MessageDirection,
    };

    setMessages([...messages, newMessage]);

    try {
      const stream = await telow.streamEvents(
        {
          input: `${message} ${selectedMentions.map((mention) => mention.connect)}`,
          chat_history: chatHistory,
          fileNames:
            fileNames.length > 0
              ? fileNames.map((name) => name).join(' DATA:')
              : '',
        },
        { version: 'v1' }
      );

      let incomingMessage = '';

      // eslint-disable-next-line no-restricted-syntax
      for await (const event of stream) {
        const eventType = event.event;
        if (eventType === 'on_chain_start') {
          if (event.name === 'Telow') {
            setAiState("I'm checking...");
          }
        } else if (eventType === 'on_chain_end') {
          if (event.name === 'Telow') {
            setAiState('Done');
            setIsAIAction(false);
            setVectorStore(null);
            setFileNames([]);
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
            setSelectedMentions([]);
            if (messageListRef.current) {
              const messageListElement = messageListRef.current;
              messageListElement.scrollTop = messageListElement.scrollHeight;
            }
          }
        } else if (eventType === 'on_llm_stream') {
          const content = event.data?.chunk?.message?.content;
          if (content !== undefined && content !== '') {
            incomingMessage += content;
            setStreamedMessage(incomingMessage);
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
      console.error('Error sending message:', error);
      if (error instanceof Error) {
        toast({
          position: 'top-right',
          title: 'Error sending message',
          description: error.message,
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
      }

      setSelectedMentions([]);
      setIsAIAction(false);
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
   * Mention / Suggestion
   */

  const searchGoogleDriveForFiles = async (query: string, gToken: string) => {
    const searchQuery = `name contains '${query}' and (mimeType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' or mimeType = 'application/vnd.ms-excel')`;

    try {
      const response = await fetch(
        `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(searchQuery)}&fields=files(id,name)`,
        {
          headers: {
            Authorization: `Bearer ${gToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const data = await response.json();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return data.files.map((file: any) => {
        return {
          connect: file.name,
          image: GoogleDriveIcon,
          data: file,
          type: 'file',
        };
      });
    } catch (error) {
      console.error('Error searching Google Drive:', error);
      return [];
    }
  };

  const onMultipleSearch = async (event: MentionSearchEvent) => {
    const { trigger } = event;

    if (trigger === '@') {
      setTimeout(async () => {
        const { query } = event;
        let suggestions;

        if (!query.trim().length) {
          suggestions = [...connects];
        } else {
          const filteredConnects = connects.filter((tag) => {
            return tag.connect.toLowerCase().startsWith(query.toLowerCase());
          });

          try {
            const gToken = await getValidAccessToken();
            const driveFiles = await searchGoogleDriveForFiles(query, gToken);
            suggestions = [...filteredConnects, ...driveFiles];
          } catch (error) {
            console.error('Error during search:', error);
            suggestions = filteredConnects; // Fallback to filteredConnects on error
          }
        }

        setMultipleSuggestions(
          suggestions.map((suggestion) => {
            return {
              connect: suggestion.connect,
              image: suggestion.image || '',
              data: suggestion,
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

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleMentionSelects = async (e: any) => {
    setIsAIAction(true);
    const mention = e.suggestion;
    const cursorPosition = e.cursorPosition || inputMessage.length;
    const textBefore = inputMessage.substring(0, cursorPosition);
    const textAfter = inputMessage.substring(cursorPosition);
    const newText = `${textBefore.slice(0, -mention.connect.length - 1)}${textAfter}`;

    if (
      mention.data.type === 'file' &&
      googleAccessToken &&
      mention.data.data.id
    ) {
      setFileNames([...fileNames, mention.data.data.name]);
      setDocLoaders([
        ...docLoaders,
        ...(await getGoogleDriveFileAsBufferAndReturnChunk(
          googleAccessToken,
          mention.data.data.id,
          mention.data.data.name
        )),
      ]);
    } else {
      setIsAIAction(false);
    }

    setInputMessage(newText);
    setSelectedMentions([...selectedMentions, e.suggestion]);
  };

  return (
    <Grid templateColumns="repeat(12, 1fr)">
      <GridItem colSpan={12}>
        <MainContainer
          className="main-container"
          style={{
            height: selectedMentions.length > 0 ? '71vh' : '74vh',
          }}
        >
          <ChatContainer>
            <MessageList
              ref={messageListRef}
              autoScrollToBottom
              autoScrollToBottomOnMount
              id="message-list"
              className="message-list-custom"
              scrollBehavior="auto"
              typingIndicator={
                isAIAction ? <TypingIndicator content={aiState} /> : null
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
                  key={`${message.sentTime}-${message.sender}`}
                  className={
                    message.direction === 'incoming'
                      ? 'custom-incoming'
                      : 'custom-outgoing'
                  }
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
                      <ChakraAvatar
                        size="md"
                        src={user?.picture ? user?.picture : ''}
                        name={
                          user?.given_name
                            ? `${user?.given_name} ${user?.family_name}`
                            : ''
                        }
                      />
                    )}
                    <ChatMessageRenderer message={message.message || ''} />
                  </Message.CustomContent>
                  <Message.Footer />
                </Message>
              ))}
              {streamedMessage && (
                <Message
                  key="streaming-message"
                  className="custom-incoming"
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
        <Box border="1px solid #e7e7e7" p={3} borderRadius="10px" shadow="md">
          {selectedMentions.length > 0 && (
            <Box pb={4} display="flex" gap={3}>
              {selectedMentions.map((mention) => {
                return (
                  <Tag
                    key={mention.connect}
                    size="md"
                    colorScheme="white"
                    shadow="md"
                    borderRadius="full"
                  >
                    <ChakraAvatar
                      src={mention.image || ''}
                      size="xs"
                      mr={3}
                      className="avatar-tags"
                      name={mention.connect}
                    />
                    <TagLabel>{mention.connect}</TagLabel>
                    <TagCloseButton
                      onClick={() => {
                        return setSelectedMentions(
                          selectedMentions.filter(
                            (rMention) => rMention.connect !== mention.connect
                          )
                        );
                      }}
                    />
                  </Tag>
                );
              })}
            </Box>
          )}
          <Box display="flex" alignItems="center">
            <Mention
              panelClassName="mentions-panel-custom"
              style={{ fontFamily: 'graphie', fontWeight: 600 }}
              className="mentions-input-custom"
              value={inputMessage}
              trigger={['@']}
              suggestions={multipleSuggestions}
              field={['connect']}
              placeholder="Ask or search for anything. Use @ to tag a connect."
              onSearch={(e) => {
                onMultipleSearch(e);
              }}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              itemTemplate={multipleItemTemplate}
              disabled={isAIAction}
              onKeyDown={(event: React.KeyboardEvent<HTMLTextAreaElement>) => {
                if (event.key === 'Enter' && !overlayVisible) {
                  event.preventDefault();
                  handleSend(inputMessage);
                }
              }}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setInputMessage(e.target.value)
              }
              onSelect={(e: any) => {
                handleMentionSelects(e);
              }}
              onShow={() => {
                setOverlayVisible(true);
              }}
              onHide={() => {
                setOverlayVisible(false);
              }}
            />
            <PrimeButton
              rounded
              icon="pi pi-check"
              aria-label="Filter"
              style={{
                height: '50px',
                width: '50px',
                border: '1px solid #ccc',
                background: !inputMessage ? '#f7f8f9' : '#000',
                color: !inputMessage ? '#000' : '#fff',
                transition: 'all 0.3s',
              }}
              disabled={!inputMessage}
              onClick={() => handleSend(inputMessage)}
            >
              <CiCircleChevRight style={{ margin: 'auto' }} size={20} />
            </PrimeButton>
          </Box>
        </Box>
        <Box width="100%" display="flex" justifyContent="space-around" py={4}>
          <Text fontSize="0.75rem" color="#656565">
            AI model may make mistakes. Please double-check important
            information.
          </Text>
        </Box>
      </GridItem>
    </Grid>
  );
};

export default Chat;
