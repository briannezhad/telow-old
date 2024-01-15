import React, { FC } from 'react';
import { Authorizer} from '@authorizerdev/authorizer-react';
import { Box, Card, CardBody, Flex, Grid, GridItem, Heading, Image } from '@chakra-ui/react';
import './Auth.scss'
import { Link} from 'react-router-dom';
import Logo from '../../assets/images/telow-logo.svg'
import Lottie from 'lottie-react';
import WomenMonitoring from '../../assets/lotties/women-seating_monitoring.json'
import { GiMultipleTargets } from "react-icons/gi";
import { MdOutlineAutoMode } from "react-icons/md";
import { CiDollar } from 'react-icons/ci';
import { RiEmojiStickerLine } from "react-icons/ri";


interface AuthProps {}

const Auth: FC<AuthProps> = () => {
   document.title = "Login / Sign-Up | Telow"

   return (
      <Grid templateColumns='repeat(12, 1fr)' gap={5} style={{backgroundColor: '#f7f7f7'}} height={'100vh'}>
         <GridItem 
         colSpan={{base: 12, md: 6}} 
         background={'#A1FE01'} 
         display={{base: 'none', md: 'initial'}}
         textAlign={'center'}
         position={'relative'}
         >
            <Lottie
               style={{
              
               maxWidth: '550px',
               zIndex: -1,
               overflow: "hidden",
               display: 'inline-block',
               marginTop: '0%'
               }}
            animationData={WomenMonitoring} loop={true} />
            <Box className='signup-arrow'></Box>
            <Grid templateColumns='repeat(12, 1fr)' gap={5} px={12} textAlign={'left'} >
               <GridItem colSpan={3}>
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
               <GridItem colSpan={3}>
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
               <GridItem colSpan={6}>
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
               <GridItem colSpan={3}>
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
               <GridItem colSpan={5}>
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
               <GridItem colSpan={4}>
                  <Card className='featured-card promotion-card'>
                     <CardBody>
                        <Heading size={'lg'} mb={1}>
                           <RiEmojiStickerLine />
                        </Heading>
                        <Heading size={'sm'}>
                           14 Days Free Trial / Per Instance. 
                        </Heading>
                     </CardBody>
                  </Card>
               </GridItem>
            </Grid>
         </GridItem>
         <GridItem colSpan={{base: 12, md: 6}} p={'25px'}>
            <Flex justifyContent={'left'}>
               <Link to="https://telow.com">
                  <Image maxWidth={'150px'} src={Logo} mt={'20%'} />
               </Link>
            </Flex>
            <Box mt={'10%'} >
               {/* <Heading>Coming Soon.</Heading>
               <small>Our developers are working hard to bring telow to the public.</small> */}
               <Heading size={'md'}>
                  Login / Sign Up
               </Heading>
               <small>Log in or sign up for a Telow account through these channels.</small>
               <Box width={{base: '100%', md: '70%'}} mx={'auto'} mt={'10%'}>
                  <Authorizer />
               </Box>
            </Box>
         </GridItem>
      </Grid>
   )
}

export default Auth;
