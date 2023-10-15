import { Flex, Grid, GridItem, Heading, ListItem, Text} from '@chakra-ui/react';
import React, { FC } from 'react';
import LanguageIcons from '../../LanguageIcons/LanguageIcons';
import { bool } from 'aws-sdk/clients/signer';
import { NotificationPayload } from '../../../API/Model/NotificationPayload.model';
var Lorem = require('react-lorem-component');

interface NotificationItemProps {
  payload?: NotificationPayload,
  active?: bool
}

const NotificationItem: FC<NotificationItemProps> = (props) => {
  return(
    <>
      {props.payload && 
        <ListItem borderBottom={'1px solid #e7e7e7'} background={'#fafbfd'} p={'25px'} backgroundColor={props.active?'#f0f4fc':'none'}>
          <Grid templateColumns='repeat(12, 1fr)' gridTemplateRows={'min-content'}>
            <GridItem  colSpan={1}>
              <LanguageIcons iconSize='sm' language='JS' />
            </GridItem>
            <GridItem  colSpan={11} pl={3}>
                  <Flex justifyContent={'space-between'}>
                    <Heading m={0} size={'sm'}>
                        {props.payload.domain}
                    </Heading>
                    <small color='#ccc'>3d</small>
                  </Flex>
                  <Text fontSize={'13px'} mt={2}>
                    {props.payload.message}
                  </Text>
            </GridItem>
          </Grid>
        </ListItem>
      }
    </>
  )
}

export default NotificationItem;