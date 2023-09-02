import { AvatarGroup, Card, CardBody, Divider, Flex, Stat, StatGroup, StatLabel, StatNumber, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import { BsHddNetwork } from 'react-icons/bs';
import { Instances } from '../../API/Model/Instances.model';
import _ from 'lodash';
import LanguageIcons from '../LanguageIcons/LanguageIcons';


interface InstanceCardsProps {
  instance?: Instances
}

const InstanceCards: FC<InstanceCardsProps> = (props) => {

const groupLanguages: any = _.groupBy(props.instance?.bugs, (x)=>{
  return x.language
})

const errorLanguagePopularity = _.orderBy(Object.keys(groupLanguages).map(key=>{
  return {
    language: key,
    count: groupLanguages[key].length
  }
}), 'count', ['desc', 'asc'])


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
                <StatNumber>{props.instance!.bugs.length}</StatNumber>
              </Stat>
          </StatGroup>
        </CardBody>
    </Card>
  )
}


export default InstanceCards;
