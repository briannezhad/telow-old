import React, { FC, useEffect, useState } from 'react';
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
import { Grid, GridItem } from '@chakra-ui/react';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { useMutation } from '@apollo/client';
import { Assistant } from 'openai/resources/beta/assistants/assistants';
import { Thread } from 'openai/resources/beta/threads/threads';
import { Run } from 'openai/resources/beta/threads/runs/runs';
import { ThreadMessagesPage } from 'openai/resources/beta/threads/messages/messages';
import { MessageDirection } from '@chatscope/chat-ui-kit-react/src/types/unions';
import { Instances } from '../../../API/Model/InstancesModel';
import TelowLogoGreen from '../../../Assets/images/square-icon-logo-green-background.jpg';
import {
  CreateChatsQuery,
  UpdateChatsQuery,
} from '../../../API/GraphQL/ChatsGraphQL';
import { GetInstancesQuery } from '../../../API/GraphQL/InstancesGraphQL';
import {
  Create_OpenAI_Assistant,
  Delete_OpenAI_Assistant_By_Instance_ID,
} from '../../../API/GraphQL/OpenAIAssistantsGraphQL';
import { useOpenAI } from '../../../Contexts/OpenAIContext';
import Prompts from './Prompts';
import Tools from './Tools';
import { useGetSingleInstance } from './AIFunctions';

interface ChatProps {
  instance: Instances | undefined;
}

const Chat: FC<ChatProps> = ({ instance }) => {
  const [messages, setMessages] = useState<MessageModel[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [createMessage] = useMutation(CreateChatsQuery);
  const [updateMessages] = useMutation(UpdateChatsQuery);
  const [createNewAssistant] = useMutation(Create_OpenAI_Assistant);
  const [deleteExistingAssistantByInstanceId] = useMutation(
    Delete_OpenAI_Assistant_By_Instance_ID
  );
  const { user } = useAuthorizer();
  const [assistant, setAssistant] = useState<Assistant>();
  const [thread, setThread] = useState<Thread>();
  const [run, setRun] = useState<Run>();
  const openai = useOpenAI();
  const getSingleInstance = useGetSingleInstance(instance?.id as string);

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

  /**
   * Helper Functions
   * const expirateDate = 30000; // TESTING PURPOSE ONLY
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

  const AIProcess = async (
    aMessages: MessageModel[],
    sendedMessage: string
  ) => {
    try {
      await openai.beta.threads.messages
        .create(instance?.openai_assistants[0].thread.id, {
          role: 'user',
          content: sendedMessage,
        })
        .then(async () => {
          await openai.beta.assistants
            .retrieve(assistant!.id)
            .then(async (getAssistant: Assistant) => {
              await openai.beta.threads
                .retrieve(thread!.id)
                .then(async (rThread: Thread) => {
                  await openai.beta.threads.runs
                    .create(rThread.id, { assistant_id: getAssistant.id })
                    .then(async (rRun) => {
                      let updatedRun = rRun;

                      while (updatedRun!.status !== 'completed') {
                        // eslint-disable-next-line no-await-in-loop
                        await new Promise((resolve) => {
                          setTimeout(resolve, 500);
                        });

                        // eslint-disable-next-line no-await-in-loop
                        updatedRun = await openai.beta.threads.runs.retrieve(
                          rThread!.id,
                          updatedRun!.id
                        );
                        if (
                          updatedRun &&
                          updatedRun.status === 'requires_action'
                        ) {
                          if (
                            updatedRun &&
                            updatedRun.status === 'requires_action' &&
                            updatedRun.required_action
                          ) {
                            const toolCalls =
                              updatedRun.required_action.submit_tool_outputs
                                .tool_calls;
                            toolCalls.map(async (tool_call) => {
                              switch (tool_call.function.name) {
                                case 'instance':
                                  if (thread && run) {
                                    await openai.beta.threads.runs.submitToolOutputs(
                                      thread.id,
                                      run.id,
                                      {
                                        tool_outputs: [
                                          {
                                            tool_call_id: tool_call.id,
                                            output: await getSingleInstance,
                                          },
                                        ],
                                      }
                                    );
                                  }
                                  break;
                                default:
                                  break;
                              }
                            });
                          }
                          setRun(updatedRun);
                        }
                      }

                      await openai.beta.threads.messages
                        .list(thread!.id)
                        .then(async (aiMessages: ThreadMessagesPage) => {
                          if ('text' in aiMessages.data[0].content[0]) {
                            const newMessage = {
                              message: aiMessages.data[0].content[0].text.value,
                              sender: 'Telow',
                              sentTime: String(Date.now()),
                              direction: 'incoming',
                            };
                            const response = [...messages, newMessage];
                            setMessages(response as MessageModel[]);
                            await storeMessages(response as MessageModel[]);
                            setIsTyping(false);
                          }
                        });
                    });
                });
            });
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

  const handSend = async (message: string) => {
    setIsTyping(true);
    const newMessage: MessageModel = {
      position: 'last',
      message,
      sender: user?.id,
      sentTime: String(Number(Date.now())),
      direction: 'outgoing' as MessageDirection,
    };
    const newMessages: MessageModel[] = [...messages, newMessage];
    setMessages([...messages, newMessage]);
    await AIProcess(newMessages, message);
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
    <Grid templateColumns="repeat(12, 1fr)">
      <GridItem colSpan={8}>
        <MainContainer>
          <ChatContainer className="MainContainer">
            <MessageList
              scrollBehavior="smooth"
              typingIndicator={
                isTyping ? (
                  <TypingIndicator content="Telow is typing..." />
                ) : null
              }
            >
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
