import React, { FC } from 'react';
import { Authorizer} from '@authorizerdev/authorizer-react';
import { Box, Button, Card, CardBody, Divider, Flex, Grid, GridItem, Heading, Image, Text } from '@chakra-ui/react';
import './Auth.scss'
import { Link} from 'react-router-dom';
import Logo from '../../assets/images/telow-logo.svg'
import AIFace from '../../assets/images/ai_face_white_optimized.jpg'
import { GiMultipleTargets } from 'react-icons/gi';
import { MdOutlineAutoMode } from 'react-icons/md';
import { CiDollar } from 'react-icons/ci';
import { RiEmojiStickerLine } from 'react-icons/ri';

interface AuthProps {}

const Auth: FC<AuthProps> = () => {
   document.title = "Login / Sign-Up | Telow"

   return (
      <Grid templateColumns='repeat(12, 1fr)' gap={5} style={{backgroundColor: '#f7f7f7'}} height={'100vh'}>
         <GridItem 
         p={'25px'}
         colSpan={{base: 12, lg: 5, xl: 7}} 
         backgroundImage={AIFace} 
         backgroundPosition={'55%'}
         backgroundSize={'cover'}
         display={{base: 'none', md: 'initial'}}
         textAlign={'center'}
         position={'relative'}
         > 
            <Box display={{base: 'none', lg: 'initial'}} className='signup-arrow'></Box>
         </GridItem>
         <GridItem colSpan={{base: 12, md: 12, lg: 7, xl: 5}} p={'25px'}>
            <Flex justifyContent={{base: 'center', lg: 'left' }}>
               <Link to="https://telow.com">
                  <Image maxWidth={'150px'} src={Logo} mt={'20%'} />
               </Link>
            </Flex>
            <Box>
               <Box mt={{base: '8%', lg: '20%'}} textAlign={'center'} >
                  {/* <Heading>Coming Soon.</Heading>
                  <small>Our developers are working hard to bring telow to the public.</small> */}
                  <Heading size={'xl'}>
                     Log In & Sign Up.
                  </Heading>
                  <Text mt={5} style={{color: "#bdc2c7", fontSize: '1.15rem'}}>
                     Log in or sign up for a Telow account through these channels.
                  </Text>
                  <Divider mt={5} mb={5} />
                  <Box mx={'auto'} mt={10}>
                     <Authorizer />
                  </Box>
                  <Divider mt={5} mb={10} />
               </Box>
               <Grid templateColumns='repeat(12, 1fr)' gap={5} textAlign={'left'} >
                  <GridItem colSpan={{base: 12, lg: 3}}>
                     <Card className='featured-card'>
                        <CardBody>
                           <Heading size={'lg'}>
                              5X
                           </Heading>
                           <Heading size={'sm'}>
                              Faster Bug Resolution
                           </Heading>
                        </CardBody>
                     </Card>
                  </GridItem>
                  <GridItem colSpan={{base: 12, lg: 3}}>
                     <Card className='featured-card'>
                        <CardBody>
                           <Heading size={'lg'}>
                              32.5%
                           </Heading>
                           <Heading size={'sm'}>
                              Saving on Project Budget
                           </Heading>
                        </CardBody>
                     </Card>
                  </GridItem>
                  <GridItem colSpan={{base: 12, lg: 6}}>
                     <Card className='featured-card'>
                        <CardBody>
                           <Heading size={'lg'} mb={1}>
                              <GiMultipleTargets />
                           </Heading>
                           <Heading size={'sm'}>
                              Enhanced coding precision and improved practices through the use of AI.
                           </Heading>
                        </CardBody>
                     </Card>
                  </GridItem>
                  <GridItem colSpan={{base: 12, lg: 4}}>
                     <Card className='featured-card'>
                        <CardBody>
                           <Heading size={'lg'} mb={1}>
                              <MdOutlineAutoMode />
                           </Heading>
                           <Heading size={'sm'}>
                              Identify Issues Automatically
                           </Heading>
                        </CardBody>
                     </Card>
                  </GridItem>
                  <GridItem colSpan={{base: 12, lg: 4}}>
                     <Card className='featured-card'>
                        <CardBody>
                           <Heading size={'lg'} mb={1}>
                              <CiDollar />
                           </Heading>
                           <Heading size={'sm'}>
                              Enhance the usability of your platform to boost sales.
                           </Heading>
                        </CardBody>
                     </Card>
                  </GridItem>
                  <GridItem colSpan={{base: 12, lg: 4}}>
                     <Card className='featured-card promotion-card'>
                        <CardBody>
                           <Heading size={'lg'} mb={1}>
                              <RiEmojiStickerLine />
                           </Heading>
                           <Heading size={'md'}>
                              14 Days Free Trial
                           </Heading>
                        </CardBody>
                     </Card>
                  </GridItem>
               </Grid>
            </Box>            
         </GridItem>
      </Grid>
   )
}

export default Auth;
