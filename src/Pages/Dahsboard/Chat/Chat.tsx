import React, { FC, useEffect, useState } from 'react';
import "@chatscope/chat-ui-kit-styles/dist/default/styles.min.css";
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
  MessageModel,
  TypingIndicator,
  Avatar,
} from "@chatscope/chat-ui-kit-react";
import './Chat.scss'
import OpenAI from 'openai';
import { Grid, GridItem, useToast } from '@chakra-ui/react';
import { UserOptions } from '../../../API/Model/UserOptions.model';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { useGetUserOptions } from '../../../API/Hooks/UserOptions';
import { useMutation } from '@apollo/client';
import { Instances } from '../../../API/Model/Instances.model';
import TelowLogoGreen from '../../../assets/images/square-icon-logo-green-background.jpg'
import { CREATE_Messages, UPDATE_Messages } from '../../../API/GraphQL/Messages.ql';
import { GET_Instances } from '../../../API/GraphQL/Instances.ql';
import { Bug } from '../../../API/Model/Bugs.model';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm'
import SyntaxHighlighter from 'react-syntax-highlighter';
import {dark} from 'react-syntax-highlighter/dist/esm/styles/prism'
import markdownStyle from './Markdown.module.scss'

interface ChatProps {
  instance: Instances | undefined
}

const Chat: FC<ChatProps> = ({instance}) => {
  const [messages, setMessages] = useState<any>([])
  const [isTyping, setIsTyping] = useState(false)
  const [createMessage, {loading}]  = useMutation(CREATE_Messages)
  const [updateMessages]  = useMutation(UPDATE_Messages)
  const userOptions: UserOptions | undefined = useGetUserOptions();
  const [openAIKey, setOpenAIKey] = useState<string>('API KEY')
  const { user } = useAuthorizer()
  const toast = useToast()

  useEffect(()=>{
    setMessages([])
    if(instance?.messages[0]){
      setMessages(JSON.parse(instance?.messages[0].messages as string))
    }
    if(userOptions?.openAI){
      setOpenAIKey(userOptions?.openAI)
    }
  }, [userOptions?.openAI, instance])

  const openai = new OpenAI({
    apiKey: openAIKey,
    dangerouslyAllowBrowser: true
  },);

  const handSend = async (message: string) => {
    // Update UI State
    const newMessage = {
      position: 'last',
      message: message,
      sender: user?.id,
      sentTime: String(Number(Date.now())),
      direction: "outgoing",
    }
    const newMessages = [...messages, newMessage]
    setMessages([...messages, newMessage])
    setIsTyping(true)

    // Process messages to ChatGPT
    await AIProcess(newMessages)
  }

  const bugHelperFormatForOpenAI = (contents: Bug[]) => {
    let formatted: any = []
    contents.map((content: any) => {
      formatted.push({
        content: `Bug ID ${content.id}: ${content.message} @ ${content.created_at}`,
        role: 'system'
      })
    })
    return formatted
  }
  

  const AIProcess = async (messages: any) => {

    // Create API Messages
    let apiMessages = messages.map((messageObject: any) => {
      let role = ''
      if(messageObject.sender === "Telow"){
        role = 'assistant'
      }else {
        role = 'user'
      }
      return {
        role: role,
        content: messageObject.message
      }
    })

    const bugHelper = bugHelperFormatForOpenAI(instance?.reports ? instance?.reports : [])
    console.log(bugHelper)

    // Create System Message
    const systemMessage = {
      role: 'system',
      content: `
        Your name is Telow, never mention anything about using OpenAI or ChatGPT. 
        Your are able to provide information about ${instance?.domain} base on bug reported to Telow. 
      ` // CHANGE IT 
    }

    if(openAIKey == "API KEY"){
      toast({
        title: 'OpenAI Key required.',
        description: `Please add your OpenAI key in Settings -> Advanced.`,
        status: 'info',
        duration: 9000,
        isClosable: true,
      })
      return
    }
    try {
      await openai.chat.completions.create({
        model: 'gpt-3.5-turbo-1106',
        messages: [systemMessage, ...bugHelper, ...apiMessages],
        stream: false,
        temperature: 0.1,
        max_tokens: 550,
      }).then((data: any) => {
        let response = [...messages, {
          message: data.choices[0].message.content, 
          sender: 'Telow',
          sentTime: String(Number(Date.now())),
          direction: "incoming",
        }]

        setMessages(response)

        // Store Messages to DB
        if(response.length > 2){
          // Update Existing Conversation Thread
          const messagesJson = JSON.stringify(
            [...messages, {
              message: data.choices[0].message.content, 
              sender: 'Telow',
              sentTime: String(Number(Date.now())),
              direction: "incoming",
            }]
          );
          try {
            updateMessages({variables: {
                instance_id: instance?.id,
                user_id: user?.id,
                messages: messagesJson
            }, refetchQueries: [
                { query: GET_Instances}
            ]})
          } catch (error) {
            console.error(error)
          }

        }else{  
          // Create New Conversation Thread
          try {
            const messagesJson = JSON.stringify(
              [...messages, {
                message: data.choices[0].message.content, 
                sender: 'Telow',
                sentTime: String(Number(Date.now())),
                direction: "incoming",
              }]
            );

            createMessage({variables: {
              messages: messagesJson,
              instance_id: instance?.id,
              user_id: user?.id,
          }, refetchQueries: [
              {
                query: GET_Instances,
              }
          ]})
          } catch (error) {
            console.log(error)
          }
        }

        setIsTyping(false)
      })
      
    } catch (error: any) {
      toast({
        title: 'OpenAI',
        description: error?.message,
        status: 'error',
        duration: 9000,
        isClosable: true,
      })
    }
  }

  return (
    <Grid templateColumns='repeat(12, 1fr)'>
      <GridItem colSpan={8}>
        <MainContainer>
          <ChatContainer className='MainContainer'>
            <MessageList 
              scrollBehavior={'smooth'} 
              typingIndicator={isTyping ? <TypingIndicator content={'Telow is typing...'} /> : null}
              >
              {messages && messages.map((message: MessageModel, index: React.Key | null | undefined) => {
                return (
                  <Message
                    key={index}
                    model={{
                      sentTime: message.sentTime,
                      sender: message.sender,
                      direction: message.direction,
                      position: message.position,
                    }}>
                      {message.direction === 'incoming' ? (<Avatar size={'sm'} src={TelowLogoGreen} name={'Telow'} />) : (<Avatar size={'sm'} src={user?.picture ? user?.picture : ''} name={user?.given_name ? user?.given_name : ''} />)}
                      <Message.CustomContent>
                        <ReactMarkdown
                        className={markdownStyle.markdownbody}
                        children={message.message ? message.message : ''} 
                        remarkPlugins={[remarkGfm]} 
                        components={{
                          code({node, inline, className, children, ...props}) {
                            const match = /language-(\w+)/.exec(className || '')
                            return !inline && match ? (
                              <SyntaxHighlighter
                                {...props}
                                children={String(children).replace(/\n$/, '')}
                                style={dark}
                                PreTag="div"
                              />
                            ) : (
                              <code {...props} className={className}>
                                {children}
                              </code>
                            )
                          }
                        }}
                        />
                      </Message.CustomContent>
                  </Message>
                )
              }
              )}
            </MessageList>
            <MessageInput attachButton={false} placeholder={`Hi ${user?.given_name}, How can I help you today?`} onSend={handSend} />
          </ChatContainer>
        </MainContainer>  
      </GridItem>      
    </Grid>
  );
}

export default Chat;
