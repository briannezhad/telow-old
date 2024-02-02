import React, { FC, useEffect, useRef, useState } from 'react';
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
import { Run } from 'openai/resources/beta/threads/runs/runs';
import { MessageDirection } from '@chatscope/chat-ui-kit-react/src/types/unions';
import moment from 'moment';
import { Instances } from '../../../API/Model/InstancesModel';
import TelowLogoGreen from '../../../Assets/images/square-icon-logo-green-background.jpg';
import {
  CreateChatsQuery,
  UpdateChatsQuery,
} from '../../../API/GraphQL/ChatsGraphQL';
import { GetInstancesQuery } from '../../../API/GraphQL/InstancesGraphQL';
import {
  CreateAssistantQuery,
  DeleteAssistantByInstanceId,
} from '../../../API/GraphQL/OpenAIAssistantsGraphQL';
import { useOpenAI } from '../../../Contexts/OpenAIContext';
import Prompts from './Includes/Prompts';
import Tools from './Includes/Tools';
import { useGetSingleInstance } from './Includes/AIFunctions';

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
  const [run, setRun] = useState<Run>();
  const openai = useOpenAI();
  const getSingleInstance = useGetSingleInstance(instance?.id as string);
  const messageListRef = useRef<HTMLDivElement>(null);

  const storeMessages = async (sMessages: MessageModel[]) => {
    const messagesJson = JSON.stringify(sMessages);

    if (messages.length > 2) {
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
  };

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

  const updateRunStatus = async (
    nAssistant: Assistant,
    nThread: Thread,
    oMessages: MessageModel[]
  ) => {
    let nRun = await openai.beta.threads.runs.create(nThread.id, {
      assistant_id: nAssistant.id,
    });
    while (nRun!.status !== 'completed') {
      // eslint-disable-next-line no-await-in-loop
      await new Promise((resolve) => {
        setTimeout(resolve, 500);
      });
      // eslint-disable-next-line no-await-in-loop

      try {
        // eslint-disable-next-line no-await-in-loop
        nRun = await openai.beta.threads.runs.retrieve(nThread!.id, nRun!.id);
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
              console.log(tool_call.function.name);
              switch (tool_call.function.name) {
                case 'instance':
                  await openai.beta.threads.runs.submitToolOutputs(
                    nThread!.id,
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
      .list(nThread.id)
      .then(async (aiMessages) => {
        if ('text' in aiMessages.data[0].content[0]) {
          const newAIMessage: MessageModel = {
            message: aiMessages.data[0].content[0].text.value,
            sender: 'Telow',
            sentTime: String(Date.now()),
            direction: 'incoming' as MessageDirection,
            position: 'last',
          };
          const response: MessageModel[] = [...oMessages, newAIMessage];
          console.log(response);
          setMessages(response);
          await storeMessages(response);
          setIsTyping(false);
        }
      });
  };

  const AIProcess = async (nMessage: MessageModel) => {
    try {
      await openai.beta.threads.messages
        .create(instance?.openai_assistants[0].thread.id, {
          role: 'user',
          content: nMessage.message as string,
        })
        .then(async () => {
          const rAssistant: Assistant = await openai.beta.assistants.retrieve(
            assistant!.id
          );

          const rThread: Thread = await openai.beta.threads.retrieve(
            thread!.id
          );
          const oMessages = [...messages, nMessage];
          updateRunStatus(rAssistant, rThread, oMessages);
        });
    } catch (error: unknown) {
      console.log(error);
    }
  };

  useEffect(() => {
    setMessages([]);
    if (instance?.chats[0]) {
      setMessages(JSON.parse(instance?.chats[0].messages as string));
    }
  }, [instance]);

  useEffect(() => {
    if (messageListRef.current) {
      const messageListElement = messageListRef.current;
      messageListElement.scrollTop = messageListElement.scrollHeight;
    }
  }, [messages]);

  const handSend = async (message: string) => {
    setIsTyping(true);
    const newMessage: MessageModel = {
      position: 'last',
      message,
      sender: user?.id,
      sentTime: String(Number(Date.now())),
      direction: 'outgoing' as MessageDirection,
    };
    setMessages([...messages, newMessage]);
    await AIProcess(newMessage);
  };

  /**
   * Assistant
   */

  useEffect(() => {
    const deleteInstanceOldAssistant = async (instanceId: string) => {
      try {
        deleteExistingAssistantByInstanceId({
          variables: {
            instance_id: instanceId,
          },
          refetchQueries: [{ query: GetInstancesQuery }],
        });
      } catch (error) {
        console.error(error);
      }
    };

    const createAssistant = async (
      aInstance: Instances
    ): Promise<Assistant> => {
      if (!aInstance) {
        throw new Error('Instance is undefined');
      }
      const currentFormattedDate = formatDate(new Date());
      try {
        const createOpenAIAssistant = await openai.beta.assistants.create({
          name: `Assistant:${aInstance.domain}:${currentFormattedDate}`,
          description: `Trained Model by Telow for ${aInstance.domain} and Instance ID: ${aInstance.id}`,
          instructions: Prompts(),
          tools: Tools,
          model: 'gpt-3.5-turbo-1106',
        });
        return createOpenAIAssistant;
      } catch (error) {
        console.error(error);
        throw error;
      }
    };

    const createInstanceWithNewAssistantAndThread = async (
      instanceId: string,
      newAssistant: Assistant
    ) => {
      try {
        await openai.beta.threads.create().then((nThread: Thread) => {
          setThread(nThread);
          createNewAssistant({
            variables: {
              instance_id: instanceId,
              user_id: user?.id,
              assistant: newAssistant,
              thread: nThread,
            },
            refetchQueries: [{ query: GetInstancesQuery }],
          });
        });
      } catch (error) {
        console.error(error);
      }
    };

    const checkAndUpdateAssistantAndThread = async () => {
      if (
        instance?.openai_assistants &&
        instance.openai_assistants.length > 0
      ) {
        const lastAssistant = instance.openai_assistants[0];
        setAssistant(lastAssistant.assistant);
        setThread(lastAssistant.thread);
        if (isAssistantOutdated(lastAssistant as unknown as Assistant)) {
          await openai.beta.assistants
            .del(lastAssistant.assistant.id)
            .then(async () => {
              deleteInstanceOldAssistant(instance.id);
            });
        }
      } else {
        createAssistant(instance as Instances).then(
          (createdAssistant: Assistant) => {
            if (instance)
              createInstanceWithNewAssistantAndThread(
                instance.id,
                createdAssistant
              );
            setAssistant(createdAssistant);
          }
        );
      }
    };

    if (instance) {
      checkAndUpdateAssistantAndThread();
    }
  }, [
    createNewAssistant,
    deleteExistingAssistantByInstanceId,
    instance,
    openai.beta.assistants,
    openai.beta.threads,
    user?.id,
  ]);

  useEffect(() => {
    const runTheRun = async () => {
      if (run && run.status === 'requires_action') {
        const toolCalls = run.required_action!.submit_tool_outputs.tool_calls;
        toolCalls.map(async (tool_call) => {
          if (tool_call.function.name === 'instance') {
            await getSingleInstance;
          }
        });
      }
    };
    runTheRun();
  }, [getSingleInstance, run, setRun]);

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
                          ? moment(
                              new Date(
                                Number(message.sentTime)
                              ).toLocaleString()
                            ).fromNow()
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
              placeholder={`Hi ${user?.given_name}, How can I help you today?`}
              onSend={handSend}
            />
          </ChatContainer>
        </MainContainer>
      </GridItem>
    </Grid>
  );
};

export default Chat;
