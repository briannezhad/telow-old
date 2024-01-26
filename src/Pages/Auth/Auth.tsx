import React, { FC } from 'react';
import { Authorizer} from '@authorizerdev/authorizer-react';
import { Box, Button, Card, CardBody, Divider, Flex, Grid, GridItem, Heading, Image, Text } from '@chakra-ui/react';
import './Auth.scss'
import { Link} from 'react-router-dom';
import Logo from '../../Assets/images/telow-logo.svg'
// import AIFace from '../../assets/images/ai_face_white_optimized.jpg'
import { GiMultipleTargets } from 'react-icons/gi';
import { MdOutlineAutoMode } from 'react-icons/md';
import { CiDollar } from 'react-icons/ci';
import { RiEmojiStickerLine } from 'react-icons/ri';
import HoverRobot from '../../Assets/lotties/Hover_robot.json'
import ArrowLine from '../../Assets/lotties/arrow_line.json'
import Lottie from 'lottie-react';

interface AuthProps {}

const Auth: FC<AuthProps> = () => {
   document.title = "Login / Sign-Up | Telow"

   return (
      <Grid templateColumns='repeat(12, 1fr)' gap={5} style={{backgroundColor: '#f7f7f7'}} height={'100vh'}>
                  <GridItem colSpan={{base: 12, md: 12, lg: 7, xl: 6}} p={'25px'}>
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
                  <Box mx={'auto'} mt={10} px={{base: 4, lg: 12}}>
                     <Authorizer />
                  </Box>
                  <Divider mt={5} mb={10} />
               </Box>
               <Grid templateColumns='repeat(12, 1fr)' gap={5} textAlign={'left'} px={12}>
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
         <GridItem 
         p={'25px'}
         colSpan={{base: 12, lg: 5, xl: 6}} 
         background={'#000000'}
         backgroundPosition={'55%'}
         backgroundSize={'cover'}
         display={{base: 'none', md: 'initial'}}
         textAlign={'center'}
         position={'relative'}
         > 
            <Box style={{
               textAlign: 'center',
               display: 'inline-block',
               width: '100%',
            }}>
               <Box height={'100%'}  display={'inline-block'} mt={10} width={'80%'}>
                  <Lottie
                     style={{
                        width: '90%',
                        zIndex: -1,
                        overflow: "hidden",
                        display: 'inline-block',
                     }}
                     animationData={HoverRobot} loop={true} />
                  <Heading fontSize={'4xl'} fontWeight={'600'} color={'white'}>
                     Start your project advanture with <span style={{color: '#A1FE01'}}>Telow</span>. 
                  </Heading>
                  {/* <Lottie
                     style={{
                        width: '100%',
                        zIndex: -1,
                        overflow: "hidden",
                        display: 'inline-block',
                     }}
                     animationData={ArrowLine} loop={true} /> */}
                  <Text mt={2} style={{color: "#bdc2c7", fontSize: '1.65rem'}}>
                     Telow assists in app monitoring, provides insights on project health, aids in issue resolution, and enhances coding practices.
                  </Text>
               </Box>
            </Box>
         </GridItem>
      </Grid>
   )
}

export default Auth;
