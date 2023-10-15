import './Notifications.scss'
import { OrderedList, useToast } from '@chakra-ui/react';
import React, { FC, useEffect, useState } from 'react';
import NotificationItem from './NotificationItem/NotificationItem';
import AWS from 'aws-sdk';
import { useAuthorizer } from '@authorizerdev/authorizer-react';

import { Novu } from "@novu/node";
import { set } from 'lodash';
import { Bug } from '../../API/Model/Bugs.model';

const novu = new Novu(process.env.REACT_APP_NOVU_API_KEY as string, {
  backendUrl: 'https://api-notifications.telow.com'
});


interface NotificationsProps {}

const Notifications: FC<NotificationsProps> = () => {
  const { user } = useAuthorizer()
  const [messages, setMessages] = useState<any>()
  const toast = useToast()

  useEffect(()=>{
    if(user){
      const createNovuIdentifier = async () =>{
        await novu.subscribers.identify(user.id, {
          email: user.email,
          firstName: user.given_name as string,
          lastName: user.family_name as string,
          phone: user.phone_number as string,
        });
      }
      createNovuIdentifier()
    }
  }, [user])

  useEffect(()=>{
    const getAllMessages = async() =>{
      if(user){
        const { data: inAppMessages } = await novu.subscribers.getNotificationsFeed(
          user?.id,
          {
            page: 0,
            limit: 100,
            seen: true,
            read: true,
          }
        );

        console.log(inAppMessages)
        setMessages(inAppMessages)
      }
    }
    getAllMessages()
  }, [novu])


  return(
    <>
      <OrderedList listStyleType={'none'} margin={0}>
        {messages && messages.data.map((message: any)=>{
          return(
            <>
              {message.payload?.url &&  message.payload?.message &&  message.payload?.language &&
                <NotificationItem key={message.id} payload={message.payload} />
              }
            </>
          )
        })}
      </OrderedList>
    </>
  )
}

export default Notifications;
