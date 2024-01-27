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
import { Grid, GridItem, useToast } from '@chakra-ui/react';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { useMutation } from '@apollo/client';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';
import ReactMarkdown from 'react-markdown';
import { Instances } from '../../../API/Model/InstancesModel';
import TelowLogoGreen from '../../../Assets/images/square-icon-logo-green-background.jpg';
import {
  CREATE_Messages,
  UPDATE_Messages,
} from '../../../API/GraphQL/ChatsGraphQL';
import { GET_Instances } from '../../../API/GraphQL/InstancesGraphQL';
import markdownStyle from './Markdown.module.scss';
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
  const [messages, setMessages] = useState<any>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [createMessage] = useMutation(CREATE_Messages);
  const [updateMessages] = useMutation(UPDATE_Messages);
  const [createNewAssistant] = useMutation(Create_OpenAI_Assistant);
  const [deleteExistingAssistantByInstanceId] = useMutation(
    Delete_OpenAI_Assistant_By_Instance_ID
  );
  const { user } = useAuthorizer();
  const [assistant, setAssistant] = useState<any>(null);
  const [thread, setThread] = useState<any>(null);
  const [run, setRun] = useState<any>(null);
  const toast = useToast();
  const openai = useOpenAI();
  const getSingleInstance = useGetSingleInstance(instance?.id as string);

  useEffect(() => {
    setMessages([]);
    if (instance?.chats[0]) {
      setMessages(JSON.parse(instance?.chats[0].messages as string));
    }
  }, [instance]);

  const handSend = async (message: string) => {
    setIsTyping(true);
    const newMessage = {
      position: 'last',
      message: message,
      sender: user?.id,
      sentTime: String(Number(Date.now())),
      direction: 'outgoing',
    };
    const newMessages = [...messages, newMessage];
    setMessages([...messages, newMessage]);
    await AIProcess(newMessages, message);
  };

  /**
   * Assistant
   */

  const createInstanceWithNewAssistantAndThread = async (
    instanceId: string,
    newAssistant: any
  ) => {
    try {
      await openai.beta.threads.create().then((thread: any) => {
        setThread(thread);
        createNewAssistant({
          variables: {
            instance_id: instanceId,
            user_id: user?.id,
            assistant: newAssistant,
            thread: thread,
          },
          refetchQueries: [{ query: GET_Instances }],
        });
      });
    } catch (error) {
      console.error(error);
    }
  };

  const deleteInstanceOldAssistant = async (instanceId: string) => {
    try {
      deleteExistingAssistantByInstanceId({
        variables: {
          instance_id: instanceId,
        },
        refetchQueries: [{ query: GET_Instances }],
      });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const checkAndUpdateAssistantAndThread = async () => {
      if (
        instance?.openai_assistants &&
        instance.openai_assistants.length > 0
      ) {
        const lastAssistant = instance.openai_assistants[0];
        setAssistant(lastAssistant.assistant);
        setThread(lastAssistant.thread);
        if (isAssistantOutdated(lastAssistant)) {
          await openai.beta.assistants
            .del(lastAssistant.assistant.id)
            .then((data: any) => {})
            .then(async (data: any) => {
              deleteInstanceOldAssistant(instance.id);
            });
        }
      } else {
        await createAssistant(instance).then((createdAssistant: any) => {
          if (instance)
            createInstanceWithNewAssistantAndThread(
              instance.id,
              createdAssistant
            );
          setAssistant(createdAssistant);
        });
      }
    };

    if (instance) {
      checkAndUpdateAssistantAndThread();
    }
  }, [instance]);

  useEffect(() => {
    const runTheRun = async () => {
      if (run && run.status === 'requires_action') {
        let toolCalls = run.required_action.submit_tool_outputs.tool_calls;
        for (const tool_call of toolCalls) {
          if (tool_call.function.name === 'instance') {
            await getSingleInstance;
          }
        }
      }
    };
    runTheRun();
  }, [run, setRun]);

  const AIProcess = async (messages: any, sendedMessage: string) => {
    try {
      await openai.beta.threads.messages
        .create(instance?.openai_assistants[0].thread.id, {
          role: 'user',
          content: sendedMessage,
        })
        .then(async () => {
          await openai.beta.assistants
            .retrieve(assistant.id)
            .then(async (getAssistant: any) => {
              await openai.beta.threads
                .retrieve(thread.id)
                .then(async (getThread: any) => {
                  // Create a new run
                  await openai.beta.threads.runs
                    .create(getThread.id, { assistant_id: getAssistant.id })
                    .then(async (run: any) => {
                      while (run.status !== 'completed') {
                        await new Promise((resolve) =>
                          setTimeout(resolve, 500)
                        ); // Be nice to the API
                        run = await openai.beta.threads.runs.retrieve(
                          thread.id,
                          run.id
                        );
                        if (run && run.status === 'requires_action') {
                          let toolCalls =
                            run.required_action.submit_tool_outputs.tool_calls;
                          for (const tool_call of toolCalls) {
                            switch (tool_call.function.name) {
                              case 'instance':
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
                                break;
                              default:
                                break;
                            }
                          }
                        }
                        setRun(run);
                      }

                      await openai.beta.threads.messages
                        .list(thread.id)
                        .then(async (aiMessages: any) => {
                          const newMessage = {
                            message: aiMessages.data[0].content[0].text.value,
                            sender: 'Telow',
                            sentTime: String(Date.now()),
                            direction: 'incoming',
                          };
                          const response = [...messages, newMessage];
                          setMessages(response);
                          await storeMessages(response);
                          setIsTyping(false);
                        });
                    });
                });
            });
        });
    } catch (error: any) {
      toast({
        title: 'OpenAI Error',
        description: error?.message,
        status: 'error',
        duration: 9000,
        isClosable: true,
      });
    }
  };

  const storeMessages = async (messages: any) => {
    const messagesJson = JSON.stringify(messages);

    if (messages.length > 2) {
      try {
        await updateMessages({
          variables: {
            instance_id: instance?.id,
            user_id: user?.id,
            messages: messagesJson,
          },
          refetchQueries: [{ query: GET_Instances }],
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
          refetchQueries: [{ query: GET_Instances }],
        });
      } catch (error) {
        console.log(error);
      }
    }
  };

  /**
   * Helper Functions
   */

  // Helper function to determine if an assistant is outdated to Improve our assistant daily with New Prompt Engineering
  const isAssistantOutdated = (assistant: any): boolean => {
    // const expirateDate = 30000; // TESTING PURPOSE ONLY
    const expirateDate = 24 * 60 * 60 * 1000; // milliseconds in one day
    const creationDate = new Date(assistant.created_at);
    const currentDate = new Date();
    return currentDate.getTime() - creationDate.getTime() > expirateDate;
  };

  // Function to create a new assistant
  const createAssistant = async (
    instance: Instances | undefined
  ): Promise<any> => {
    if (!instance) {
      throw new Error('Instance is undefined');
    }
    const currentFormattedDate = formatDate(new Date());
    try {
      const assistant = await openai.beta.assistants.create({
        name: `Assistant:${instance.domain}:${currentFormattedDate}`,
        description: `Trained Model by Telow for ${instance.domain} and Instance ID: ${instance.id}`,
        instructions: Prompts(),
        tools: Tools(),
        model: 'gpt-3.5-turbo-1106',
      });
      return assistant;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const formatDate = (date: {
    getFullYear: () => any;
    getMonth: () => number;
    getDate: () => any;
    getHours: () => any;
    getMinutes: () => any;
    getSeconds: () => any;
  }) => {
    const pad = (num: number) => (num < 10 ? `0${num}` : num);
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}`;
  };

  return (
    <Grid templateColumns="repeat(12, 1fr)">
      <GridItem colSpan={8}>
        <MainContainer>
          <ChatContainer className="MainContainer">
            <MessageList
              scrollBehavior={'smooth'}
              typingIndicator={
                isTyping ? (
                  <TypingIndicator content={'Telow is typing...'} />
                ) : null
              }
            >
              {messages &&
                messages.map(
                  (
                    message: MessageModel,
                    index: React.Key | null | undefined
                  ) => {
                    return (
                      <Message
                        key={index}
                        model={{
                          sentTime: message.sentTime,
                          sender: message.sender,
                          direction: message.direction,
                          position: message.position,
                        }}
                      >
                        {message.direction === 'incoming' ? (
                          <Avatar
                            size={'sm'}
                            src={TelowLogoGreen}
                            name={'Telow'}
                          />
                        ) : (
                          <Avatar
                            size={'sm'}
                            src={user?.picture ? user?.picture : ''}
                            name={user?.given_name ? user?.given_name : ''}
                          />
                        )}
                        <Message.CustomContent>
                          <ReactMarkdown
                            className={markdownStyle.markdownbody}
                            children={message.message ? message.message : ''}
                            remarkPlugins={[remarkGfm]}
                            components={{
                              code({
                                node,
                                inline,
                                className,
                                children,
                                ...props
                              }) {
                                const match = /language-(\w+)/.exec(
                                  className || ''
                                );
                                return !inline && match ? (
                                  <SyntaxHighlighter
                                    {...props}
                                    children={String(children).replace(
                                      /\n$/,
                                      ''
                                    )}
                                    style={dark}
                                    PreTag="div"
                                  />
                                ) : (
                                  <code {...props} className={className}>
                                    {children}
                                  </code>
                                );
                              },
                            }}
                          />
                        </Message.CustomContent>
                      </Message>
                    );
                  }
                )}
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
