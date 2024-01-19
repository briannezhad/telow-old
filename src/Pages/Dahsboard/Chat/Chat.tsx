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
import { is } from 'date-fns/locale';
import { UserOptions } from '../../../API/Model/UserOptions.model';
import { Create_AI_Response } from '../../../API/GraphQL/AI.ql';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { useGetUserOptions } from '../../../API/Hooks/UserOptions';
import { useMutation } from '@apollo/client';
import { Instances } from '../../../API/Model/Instances.model';
import TelowLogoGreen from '../../../assets/images/square-icon-logo-green-background.jpg'
import { CREATE_Messages, UPDATE_Messages } from '../../../API/GraphQL/Messages.ql';
import { GET_Instances } from '../../../API/GraphQL/Instances.ql';
import { parse } from 'path';
import { parseJSON } from 'date-fns';
import { set } from 'lodash';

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
      sentTime: Date.now(),
      direction: "outgoing",
    }
    const newMessages = [...messages, newMessage]
    setMessages([...messages, newMessage])
    setIsTyping(true)

    // Process messages to ChatGPT
    await AIProcess(newMessages)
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

    // Create System Message
    const systemMessage = {
      role: 'system',
      content: `
        Your name is Telow, never mention anything about using OpenAI or ChatGPT. 
        Your are able to provide information about ${instance?.domain} base on bug reported to Telow. 
        List of bugs reported to Telow: ${instance?.reports.map((bug) => bug.message).join(', ')}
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
        messages: [systemMessage, ...apiMessages],
        stream: false,
        temperature: 0.1,
      }).then((data: any) => {
        let response = [...messages, {
          message: data.choices[0].message.content, 
          sender: 'Telow',
          sentTime: Date.now(),
          direction: "incoming",
        }]

        setMessages(response)

        // Store Messages to DB
        console.log(response.length > messages.length)
        if(response.length > 2){
          // Update Existing Conversation Thread
          const messagesJson = JSON.stringify(
            [...messages, {
              message: data.choices[0].message.content, 
              sender: 'Telow',
              sentTime: Date.now(), // Use TimeStamp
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
                sentTime: Date.now(),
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
    <Grid templateColumns='repeat(12, 1fr)' height={'93.6vh'}>
      <GridItem colSpan={12}>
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
                    model={message as MessageModel}>
                      {message.direction === 'incoming' ? (<Avatar src={TelowLogoGreen} name={'Telow'} />) : (<Avatar src={user?.picture ? user?.picture : ''} name={user?.given_name ? user?.given_name : ''} />)}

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
