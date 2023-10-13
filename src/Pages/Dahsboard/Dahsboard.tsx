import { FC, useEffect, useState } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import { Grid, GridItem, Heading, Divider, Flex, useToast, Box, Text, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerHeader, DrawerOverlay, useDisclosure} from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Link, Navigate } from 'react-router-dom';
import { useGetInstances } from '../../API/Hooks/Instances';
import { Instances } from '../../API/Model/Instances.model';
import InstanceCards from '../../Components/InstanceCards/InstanceCards';
import {useActiveInstanceStore}from '../../States/instancesStore';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import Stripe from 'stripe';
import { useMutation } from '@apollo/client';
import { GET_User_Options, CREATE_User_Options_With_StripeID } from '../../API/GraphQL/UserOptions.ql';
import Lottie from 'lottie-react';
import RobotSwing from '../../assets/lotties/robot-swing.json'
import Notifications from '../../Components/Notifications/Notifications';
import MenuSidebar from '../../Components/MenuSidebar/MenuSidebar';
import { IoIosNotificationsOutline } from 'react-icons/io';
import { size } from 'lodash';



interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   const instances: Instances[] | undefined = useGetInstances();
   const addActiveInstance = useActiveInstanceStore((state) => state.addInstance)
   const { user } = useAuthorizer()
   const [updateUserOptionsStripeID]  = useMutation(CREATE_User_Options_With_StripeID)
   const [stripe, setStripe] = useState<Stripe>() 
   const [delinquent, setDelinquent] = useState<boolean>(false)
   const toast = useToast()
   const { isOpen, onOpen, onClose } = useDisclosure()

   useEffect(()=>{
      if(process.env.REACT_APP_STRIPE_SECRET_KEY){
         setStripe(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
            apiVersion: '2023-08-16',
         }))
      }
   }, [user])

   useEffect(()=>{
      if(user && stripe){
         createStriperCustomer(user)
         checkStripeAccountStatus();
      }
   }, [stripe, user])

   const checkStripeAccountStatus = async () => {
      const checkStripeUser = await stripe?.customers.list({email: user?.email})
      if(checkStripeUser){
         setDelinquent(checkStripeUser?.data[0]?.delinquent as boolean)
      }
   }


   const createStriperCustomer = async (user: any) => {
      try {
         await stripe?.customers.list({email: user.email}).then(async (list)=>{
            if(list.data.length == 0){
               const params: Stripe.CustomerCreateParams = {
                  metadata: {
                     user_id: user.id,
                     phone: user.phone_number,
                     user_method: user.signup_methods
                  },
                  name: `${user.given_name} ${user.family_name}`,
                  email: user.email
               };
      
               const createdCustomer: Stripe.Customer = await stripe?.customers.create(params);
               if(createdCustomer){
                  updateUserOptionsStripeID({variables: {
                     stripeId: createdCustomer.id,
                     user_id: user?.id
                  }, onCompleted(data: any) {
                     if(data) {
                        toast({
                           title: 'Welcome to Telow!',
                           status: 'success',
                           duration: 9000,
                           isClosable: true,
                           })
                     }
                  }, onError(error: any) {
                     console.error(error)
                  }, refetchQueries: [
                        { query: GET_User_Options}
                     ]
                  })
               }
            }
         }).catch((error)=>{
            console.error(error)
         })
      } catch (error) {
         
      }
   }

   const notificationMenu = () => {
      isOpen ? onClose() : onOpen()
   }

   return (
      <Box>
         <Header title="Dashboard | Telow" />
         <Grid templateColumns='repeat(12, 1fr)' gridTemplateRows={'min-content'} boxShadow={'0px 3px 4px #cccccc30'} borderBottom={'1px solid #d8d8d8'}>
            <GridItem  colSpan={{base: 12, md: 6, lg: 3}} borderRight={'solid 1px #e8e8e8'}>
               <Flex  px={'25px'} justifyContent={'space-between'} height={'100%'} alignItems={'center'}>
                  
                  
               </Flex>
            </GridItem>
            <GridItem  colSpan={{base: 12, md: 6, lg: 9}}>
               <Flex  px={'25px'} justifyContent={'space-between'} py={5} height={'100%'} alignItems={'center'}>
                  <Heading m={0} size={'sm'}>
                     Instances
                  </Heading>
                  {!delinquent && (
                     <Flex textAlign={'end'}>
                        <AddInstance />
                     </Flex>
                  )}
               </Flex>
            </GridItem>
         </Grid>
         <Divider borderColor={'blackAlpha.200'} />
         {!delinquent ? (
         <Grid templateColumns='repeat(18, 1fr)' style={{backgroundColor: '#e8eaf0'}} height={'100vh'} gridTemplateRows={'min-content'}>
            <GridItem colSpan={{base: 18, md: 1}} backgroundColor={'#f3f7ff'} height={'100vh'} overflowY={'scroll'}
               as={'aside'} 
               bg={'#fff'} 
               minHeight={{md: '100vh'}} 
               borderRight={'1px solid #e8e8e8'}
               p={'30px'}>
               <MenuSidebar menuItems={[
                  {name: 'notifications', icon: IoIosNotificationsOutline, route: '#', handler: notificationMenu}
               ]} />
               <Drawer placement={'left'} onClose={onClose} isOpen={isOpen} size={'sm'}>
                  <DrawerOverlay />
                  <DrawerContent>
                     <DrawerCloseButton />
                     <DrawerHeader>All Notifications</DrawerHeader>
                     <DrawerBody p={0}>
                        <Notifications />
                     </DrawerBody>
                  </DrawerContent>
               </Drawer>
            </GridItem>
            <GridItem colSpan={{base: 18, md: 17}}>
               <Grid templateColumns='repeat(12, 1fr)' gap={5} gridTemplateRows={'min-content'} padding={'25px'}>
      
               {instances && instances?.length > 0 ? (
                  <>
                  {instances &&  instances.map((instance: Instances)=>{
                     return (
                        <GridItem key={instance.id} colSpan={{base: 12, md: 6, lg: 4, xl: 3}}>
                           <Link to={`/instance/${instance.id}/bugs`} onClick={()=>addActiveInstance(instance)}>
                              <InstanceCards instance={instance} />
                           </Link>
                        </GridItem>
                     )
                  })}
                  </>
               ):(
                  <GridItem colSpan={{base: 12}}>
                     <Box height={'100vh'} style={{
                        textAlign: 'center',
                        display: 'inline-block',
                        width: '100%',
                     }}>
                        <Box height={'100%'} width={'30%'} display={'inline-block'} mt={10}>
                           <Lottie
                              style={{
                                 width: '60%',
                                 zIndex: -1,
                                 overflow: "hidden",
                                 display: 'inline-block',
                              }}
                              animationData={RobotSwing} loop={true} />
                           <Heading fontSize={'xl'} fontWeight={'600'}>
                           No Instance Added.
                        </Heading>
                        <Text mt={2}>Add your first Telow Instance to start tracking bugs.</Text>
                        </Box>
                     </Box>
                  </GridItem>
                  )}
               </Grid>
            </GridItem>
               
         </Grid>
         ):(
            <>
               <Navigate to={'settings/billing'} />
            </>
         )}
      </Box>
   )
};

export default Dahsboard;


