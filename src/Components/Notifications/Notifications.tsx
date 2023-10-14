import './Notifications.scss'
import { OrderedList, useToast } from '@chakra-ui/react';
import React, { FC, useEffect, useState } from 'react';
import NotificationItem from './NotificationItem/NotificationItem';
import AWS from 'aws-sdk';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { HeadlessService, FetchResult, ISession} from '@novu/headless';
import {
  NovuProvider,
  PopoverNotificationCenter,
  NotificationBell,
} from '@novu/notification-center';


interface NotificationsProps {}

const Notifications: FC<NotificationsProps> = () => {
  const [topics, setTopics] = useState<any[]>()
  const sns = new AWS.SNS();
  const { user } = useAuthorizer()
  const toast = useToast()

  const onNotificationClick = (message: any) => {
    // your logic to handle the notification click
    console.log(message)
    if (message?.cta?.data?.url) {
      window.location.href = message.cta.data.url;
    }
  }

  return(
    <>
      <NovuProvider 
        subscriberId={user?.id} 
        applicationIdentifier={process.env.REACT_APP_NOVU_IDENTIFIER as string} 
        backendUrl='https://api-notifications.telow.com'
        socketUrl='https://ws-notifications.telow.com'>
        <PopoverNotificationCenter
          colorScheme={'dark'}
          onNotificationClick={onNotificationClick}
          listItem={(notification: any) => 
            <>
              <OrderedList listStyleType={'none'} margin={0}>
                <NotificationItem />
              </OrderedList>
            </>
          }
        >
          {({ unseenCount }) => <NotificationBell unseenCount={unseenCount} />}
        </PopoverNotificationCenter>
      </NovuProvider>
    </>
  )
}

export default Notifications;
