import React, { FC } from 'react';
import { Authorizer} from '@authorizerdev/authorizer-react';
import { Box, Flex, Grid, GridItem, Heading, Image } from '@chakra-ui/react';
import './Auth.scss'
import { Link} from 'react-router-dom';
import Logo from '../../assets/images/telow-logo.svg'
import Lottie from 'lottie-react';
import WomenMonitoring from '../../assets/lotties/women-seating_monitoring.json'

interface AuthProps {}

const Auth: FC<AuthProps> = () => {
   document.title = "Login / Sign-Up | Telow"

   return (
      <Grid templateColumns='repeat(12, 1fr)' gap={5} style={{backgroundColor: '#f7f7f7'}} height={'100vh'}>
         <GridItem colSpan={{base: 12, md: 6}} background={'#A1FE01'} display={{base: 'none', md: 'initial'}}>
            <Lottie
               style={{
               width: '100%',
               zIndex: -1,
               overflow: "hidden",
               display: 'inline-block',
               marginTop: '10%'
               }}
            animationData={WomenMonitoring} loop={true} />
         </GridItem>
         <GridItem colSpan={{base: 12, md: 6}} p={'25px'}>
            <Flex justifyContent={'left'}>
               <Link to="https://telow.com">
                  <Image maxWidth={'150px'} src={Logo} mt={'20%'} />
               </Link>
            </Flex>
            <Box mt={'10%'} >
               <Heading>Coming Soon.</Heading>
               <small>Our developers are working hard to bring telow to the public.</small>
               {/* <Heading size={'md'}>
                  Login / Sign Up
               </Heading>
               <small>Log in or sign up for a Telow account through these channels.</small>
               <Box width={{base: '100%', md: '70%'}} mx={'auto'} mt={'10%'}>
                  <Authorizer />
               </Box> */}
            </Box>
         </GridItem>
      </Grid>
   )
}

export default Auth;
