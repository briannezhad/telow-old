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
import { Box, Grid, GridItem } from '@chakra-ui/react';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { useMutation } from '@apollo/client';
import { Assistant } from 'openai/resources/beta/assistants/assistants';
import { Thread } from 'openai/resources/beta/threads/threads';
import { MessageDirection } from '@chatscope/chat-ui-kit-react/src/types/unions';
import moment from 'moment';
import { Instances } from '../../../../API/Model/InstancesModel';
import TelowLogoGreen from '../../../../Assets/images/square-icon-logo-green-background.jpg';
import {
  CreateChatsQuery,
  UpdateChatsQuery,
} from '../../../../API/GraphQL/ChatsGraphQL';
import { GetInstancesQuery } from '../../../../API/GraphQL/InstancesGraphQL';
import {
  CreateAssistantQuery,
  DeleteAssistantByInstanceId,
} from '../../../../API/GraphQL/OpenAIAssistantsGraphQL';
import { useOpenAI } from '../../../../Contexts/OpenAIContext';
import Prompts from './Includes/Prompts';
import Tools from './Includes/Tools';
import {
  queryGoogleAnalytics,
  useGetSingleInstance,
} from './Includes/AIFunctions';
import useGetGAConnect from '../../../../API/Hooks/Connects/GAHook';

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
  const instanceStoredMessages: [] = instance?.chats[0]
    ? JSON.parse(instance?.chats[0].messages as string)
    : [];
  const [messages, setMessages] = useState<MessageModel[]>([
    ...instanceStoredMessages,
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [createMessage] = useMutation(CreateChatsQuery);
  const [updateMessages] = useMutation(UpdateChatsQuery);
  const [createNewAssistant] = useMutation(CreateAssistantQuery);
  const [deleteExistingAssistantByInstanceId] = useMutation(
    DeleteAssistantByInstanceId
  );
  const { user } = useAuthorizer();
  const [assistant, setAssistant] = useState<Assistant>();
  const [thread, setThread] = useState<Thread>();
  const openai = useOpenAI();
  const getSingleInstance = useGetSingleInstance(instance?.id as string);
  const messageListRef = useRef<HTMLDivElement>(null);
  const getGAConnects = useGetGAConnect();

  /**
   * Assistant & Thread
   */

  const formatDate = (date: {
    getFullYear: () => number;
    getMonth: () => number;
    getDate: () => number;
    getHours: () => number;
    getMinutes: () => number;
    getSeconds: () => number;
  }) => {
    const pad = (num: number) => (num < 10 ? `0${num}` : num);
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}`;
  };

  const isAssistantOutdated = (checkAssistant: Assistant): boolean => {
    const expirateDate = 24 * 60 * 60 * 1000; // milliseconds in one day
    const creationDate = new Date(checkAssistant.created_at);
    const currentDate = new Date();
    return currentDate.getTime() - creationDate.getTime() > expirateDate;
  };

  const deleteInstanceOldAssistant = useCallback(
    async (instanceId: string) => {
      try {
        await deleteExistingAssistantByInstanceId({
          variables: {
            instance_id: instanceId,
          },
          refetchQueries: [{ query: GetInstancesQuery }],
        });
      } catch (error) {
        console.error(error);
      }
    },
    [deleteExistingAssistantByInstanceId]
  );

  const hasCreatedAssistant = useRef(false);
  const initAssistant = useCallback(async () => {
    if (instance?.openai_assistants && instance.openai_assistants.length > 0) {
      const lastAssistant = instance.openai_assistants[0];
      setAssistant(lastAssistant.assistant);
      setThread(lastAssistant.thread);
      if (isAssistantOutdated(lastAssistant as unknown as Assistant)) {
        await openai.beta.assistants.del(lastAssistant.assistant.id);
        await deleteInstanceOldAssistant(instance.id);
      }
    } else if (!assistant && !hasCreatedAssistant.current) {
      hasCreatedAssistant.current = true;
      if (!instance) {
        throw new Error('Instance is undefined');
      }
      const currentFormattedDate = formatDate(new Date());
      try {
        await openai.beta.assistants
          .create({
            name: `Assistant:${instance.domain}:${currentFormattedDate}`,
            description: `Domain: ${instance.domain} - Instance ID: ${instance.id}`,
            instructions: Prompts(),
            tools: Tools,
            model: 'gpt-3.5-turbo',
          })
          .then(async (newAssistant) => {
            setAssistant(newAssistant);
            try {
              const nThread = await openai.beta.threads.create();
              setThread(nThread);
              await createNewAssistant({
                variables: {
                  instance_id: instance.id,
                  user_id: user?.id,
                  assistant: newAssistant,
                  thread: nThread,
                },
                refetchQueries: [{ query: GetInstancesQuery }],
              });
            } catch (error) {
              console.error(error);
            }
          });
      } catch (error) {
        console.error(error);
        throw error;
      }
    }
  }, [
    assistant,
    createNewAssistant,
    deleteInstanceOldAssistant,
    instance,
    openai.beta.assistants,
    openai.beta.threads,
    user?.id,
  ]);

  useEffect(() => {
    if (instance) {
      initAssistant();
    }
  }, [initAssistant, instance]);

  /**
   * Messaging
   */

  const handleSend = async (message: string) => {
    setIsTyping(true);
    const newMessage: MessageModel = {
      position: 'last',
      message,
      sender: user?.id,
      sentTime: String(Number(Date.now())),
      direction: 'outgoing' as MessageDirection,
    };

    setMessages([...messages, newMessage]);

    try {
      await openai.beta.threads.messages
        .create(instance?.openai_assistants[0].thread.id, {
          role: 'user',
          content: message as string,
        })
        .then(async () => {
          const rAssistant: Assistant = await openai.beta.assistants.retrieve(
            assistant!.id
          );

          const rThread: Thread = await openai.beta.threads.retrieve(
            thread!.id
          );

          let nRun = await openai.beta.threads.runs.create(rThread.id, {
            assistant_id: rAssistant.id,
          });

          while (nRun!.status !== 'completed') {
            // eslint-disable-next-line no-await-in-loop
            await new Promise((resolve) => {
              setTimeout(resolve, 500);
            });
            // eslint-disable-next-line no-await-in-loop

            try {
              // eslint-disable-next-line no-await-in-loop
              nRun = await openai.beta.threads.runs.retrieve(
                rThread!.id,
                nRun!.id
              );
              if (nRun && nRun.status === 'requires_action') {
                if (
                  nRun &&
                  nRun.status === 'requires_action' &&
                  nRun.required_action
                ) {
                  const toolCalls =
                    nRun.required_action.submit_tool_outputs.tool_calls;
                  /* eslint-disable */
                  toolCalls.forEach(async (tool_call) => {
                    switch (tool_call.function.name) {
                      case 'instance':
                        await openai.beta.threads.runs.submitToolOutputs(
                          rThread!.id,
                          nRun!.id,
                          {
                            tool_outputs: [
                              {
                                tool_call_id: tool_call.id,
                                output: await getSingleInstance,
                              },
                            ],
                          }
                        );
                        break;
                      case 'google_analytics':
                        await openai.beta.threads.runs.submitToolOutputs(
                          rThread!.id,
                          nRun!.id,
                          {
                            tool_outputs: [
                              {
                                tool_call_id: tool_call.id,
                                output:
                                  await queryGoogleAnalytics(getGAConnects),
                              },
                            ],
                          }
                        );
                        break;
                      default:
                        break;
                    }
                  });
                  /* eslint-enable */
                }
              }
            } catch (error) {
              console.log(error);
            }
          }

          await openai.beta.threads.messages
            .list(rThread.id)
            .then(async (aiMessages) => {
              if ('text' in aiMessages.data[0].content[0]) {
                const newAIMessage: MessageModel = {
                  message: aiMessages.data[0].content[0].text.value,
                  sender: 'Telow',
                  sentTime: String(Date.now()),
                  direction: 'incoming' as MessageDirection,
                  position: 'last',
                };

                const response: MessageModel[] = [
                  ...messages,
                  newMessage,
                  newAIMessage,
                ];
                setMessages(response);
                setIsTyping(false);
                const messagesJson = JSON.stringify(response);

                if (messages.length > 1) {
                  try {
                    await updateMessages({
                      variables: {
                        instance_id: instance?.id,
                        user_id: user?.id,
                        messages: messagesJson,
                      },
                      refetchQueries: [{ query: GetInstancesQuery }],
                    });
                  } catch (error) {
                    console.error(error);
                  }
                } else {
                  try {
                    await createMessage({
                      variables: {
                        messages: messagesJson,
                        instance_id: instance?.id,
                        user_id: user?.id,
                      },
                      refetchQueries: [{ query: GetInstancesQuery }],
                    });
                  } catch (error) {
                    console.log(error);
                  }
                }
              }
            });
        });
    } catch (error: unknown) {
      console.log(error);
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

  useEffect(() => {
    setMessages([...instanceStoredMessages]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instance?.chats[0]]); // Re-run this effect if selectedInstance.id changes

  return (
    <Grid templateColumns="repeat(12, 1fr)" height="100%">
      <GridItem colSpan={12} borderRight="1px solid #292929">
        <MainContainer>
          <ChatContainer className="MainContainer">
            <MessageList
              ref={messageListRef}
              autoScrollToBottom
              autoScrollToBottomOnMount
              id="message-list"
              className="message-list-custom"
              scrollBehavior="auto"
              typingIndicator={
                isTyping ? (
                  <TypingIndicator content="Telow is typing..." />
                ) : null
              }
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
                        {message.message ? message.message : ''}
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
              placeholder={`Hi ${user?.given_name}, How can I help you in regard to ${instance!.domain}?`}
              onSend={handleSend}
            />
          </ChatContainer>
          {/* <Button
            color="white"
            position="absolute"
            right={5}
            top={5}
            borderRadius="full"
            background="#262626"
            zIndex={1}
            onClick={addNewChat}
            _hover={{ background: '#292929' }}
          >
            <IoAdd size={15} />
          </Button> */}
        </MainContainer>
      </GridItem>
    </Grid>
  );
};

export default Chat;
