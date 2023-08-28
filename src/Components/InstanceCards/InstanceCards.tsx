import { Avatar, AvatarGroup, Card, CardBody, Divider, Flex, Stat, StatGroup, StatLabel, StatNumber, Text } from '@chakra-ui/react';
import React, { FC, useEffect } from 'react';
import { BsHddNetwork } from 'react-icons/bs';
import { BiLogoPhp } from 'react-icons/bi'
import {TbBrandHtml5, TbBrandJavascript, TbBrandPython, TbFileUnknown } from 'react-icons/tb'
import { Instances } from '../../API/Model/Instances.model';
import _ from 'lodash';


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
              <AvatarGroup size='xs' max={3}>
                {errorLanguagePopularity.map((l: any)=>{
                  switch (l.language) {
                    case "PHP":
                       return <Avatar key={l.language} icon={<BiLogoPhp />} backgroundColor={'#474A8A'} />
                    case "JS":
                      return <Avatar key={l.language} icon={<TbBrandJavascript />} backgroundColor={'#F0DB4F'} color={"#323330"}/>
                    case "PYTHON":
                      return <Avatar key={l.language} icon={<TbBrandPython />} backgroundColor={'#4B8BBE'} color={"#FFE873"}/>
                    case "HTML":
                      return <Avatar key={l.language} icon={<TbBrandHtml5 />} backgroundColor={'#E34C26'} color={"#fff"}/>
                    default:
                      return <Avatar key={l.language} icon={<TbFileUnknown />} />
                      break
                  }
                })}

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
