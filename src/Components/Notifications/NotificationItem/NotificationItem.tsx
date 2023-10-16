import { Button, Flex, Grid, GridItem, Heading, ListItem, Text, useToast} from '@chakra-ui/react';
import React, { FC } from 'react';
import LanguageIcons from '../../LanguageIcons/LanguageIcons';
import { bool } from 'aws-sdk/clients/signer';
import {AiOutlineDelete} from 'react-icons/ai'
import { Novu } from "@novu/node";
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import moment from 'moment'
var Lorem = require('react-lorem-component');

interface NotificationItemProps {
  message?: any,
  active?: bool
}

const NotificationItem: FC<NotificationItemProps> = (props) => {
  const { user } = useAuthorizer()
  const toast = useToast()
  const novu = new Novu(process.env.REACT_APP_NOVU_API_KEY as string, {
    backendUrl: 'https://api-notifications.telow.com'
  });

  const deleteNotification = async (id: string) =>{
    await novu.messages.deleteById(id);
  }

  const goToBug = async (message: any) => {
    if(user){
      const { data: markMessageAsRead } = await novu.subscribers.markMessageRead(
        user.id,
        message.id
      );

      console.log(markMessageAsRead)
    }
  }

  return(
    <>
      {props.message && 
        <>
          <GridItem  colSpan={1}>
            <LanguageIcons iconSize='sm' language={props.message.payload.language} />
          </GridItem>
          <GridItem  colSpan={11} pl={3}>
                <Flex justifyContent={'space-between'}>
                  <Heading m={0} size={'sm'}>
                      {props.message.payload?.domain}
                  </Heading>
                  <small color='#ccc'>{moment(props.message.payload.created_at).fromNow()}</small>
                </Flex>
                <Text fontSize={'13px'} mt={2}>
                  {props.message.payload?.message}
                </Text>
          </GridItem>
        </>
      }
    </>
  )
}

export default NotificationItem;