import { AvatarGroup, Card, CardBody, Divider, Flex, Stat, StatArrow, StatGroup, StatHelpText, StatLabel, StatNumber, Tag, TagLabel, TagLeftIcon, TagRightIcon, Text } from '@chakra-ui/react';
import React, { FC, useEffect, useState } from 'react';
import { BsHddNetwork } from 'react-icons/bs';
import {IoMdTime} from 'react-icons/io'
import { Instances } from '../../API/Model/Instances.model';
import _ from 'lodash';
import LanguageIcons from '../LanguageIcons/LanguageIcons';
import Stripe from 'stripe';
import moment from 'moment';

interface InstanceCardsProps {
  instance?: Instances
}

const InstanceCards: FC<InstanceCardsProps> = (props) => {
  const [stripe, setStripe] = useState<Stripe>()
  const [subscriptionPlan, setSubscriptionPlan] = useState<Stripe.Subscription>()
  const [remainingTrial, setRemainingTrial] = useState<number>()
  const [cycleRemaining, setCycleRemaining] = useState<number>()
  const todayDate = moment()

  const groupLanguages: any = _.groupBy(props.instance?.reports, (x)=>{
    return x.language
  })

  const errorLanguagePopularity = _.orderBy(Object.keys(groupLanguages).map(key=>{
    return {
      language: key,
      count: groupLanguages[key].length
    }
  }), 'count', ['desc', 'asc'])

  useEffect(()=>{
    if(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY && process.env.REACT_APP_STRIPE_SECRET_KEY){
      setStripe(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
          apiVersion: '2023-08-16',
      }))
    }
  }, [])

  useEffect(()=>{
    const getSubscriptionStatus = async ()=>{
      if(stripe){
        await stripe.subscriptions.retrieve(
          props.instance?.subscription_id as string
        ).then((subscription)=>{
          setSubscriptionPlan(subscription)
          if(subscription?.trial_end && subscription?.trial_end >= todayDate.unix()){
            setRemainingTrial(daysRemaining(subscription?.trial_end))
          }else {
            setCycleRemaining(daysRemaining(subscription?.current_period_end))
          }
        })
      }
    }
    getSubscriptionStatus()
  }, [props.instance, stripe])

  const daysRemaining = (date: number) => {
      let eventdate = moment.unix(date).format("MM-DD-YYYY");
      return moment(eventdate).diff(todayDate, 'days');
  }
  


  return (
    <Card borderTop={'5px solid #1a1a1a'}>
        <CardBody>
          <Flex alignItems={'center'} justifyContent={'space-between'}>
              <Flex>
                <BsHddNetwork />
                <Text marginLeft={3} fontSize={'13px'}>{props.instance!.domain}</Text>
              </Flex>
              <AvatarGroup size='xs' max={1}>
                {errorLanguagePopularity.map((l: any)=> <LanguageIcons key={l.language} iconSize='xs' language={l.language} />)}
              </AvatarGroup>
          </Flex>
          <Divider py={2} />
          <StatGroup mt={2}>
              <Stat>
                <StatLabel>Bugs Reported</StatLabel>
                <StatNumber>{props.instance!.reports.length}</StatNumber>
              </Stat>
          </StatGroup>
          <Divider my={3} />
          {remainingTrial ? (
                <Tag size={'sm'}>
                  <TagLeftIcon as={IoMdTime} />
                  <TagLabel>{remainingTrial} Day{remainingTrial>1?"s":''} Trial Remaining</TagLabel>
                </Tag>
              ): (
                <>
                {cycleRemaining && (
                  <Tag size={'sm'}>
                    <TagLeftIcon as={IoMdTime} />
                    <TagLabel>{cycleRemaining} Day{cycleRemaining>1?"s":''} Cycle Remaining</TagLabel>
                  </Tag>
                )}
                </>
              )}
        </CardBody>
    </Card>
  )
}


export default InstanceCards;
