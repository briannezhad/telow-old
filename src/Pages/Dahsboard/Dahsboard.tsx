import { FC, useEffect, useState } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import { Grid, GridItem, Heading, Divider, Flex, useToast, Box, Text} from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Link, Navigate } from 'react-router-dom';
import { useGetInstances } from '../../API/Hooks/Instances';
import { Instances } from '../../API/Model/Instances.model';
import InstanceCards from '../../Components/InstanceCards/InstanceCards';
import {useActiveInstanceStore}from '../../States/instancesStore';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import Stripe from 'stripe';
import { useMutation } from '@apollo/client';
import { GET_User_Options, UPDATE_User_Options_StripeID } from '../../API/GraphQL/UserOptions.ql';
import Lottie from 'lottie-react';
import RobotSwing from '../../assets/lotties/robot-swing.json'



interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   const instances: Instances[] | undefined = useGetInstances();
   const addActiveInstance = useActiveInstanceStore((state) => state.addInstance)
   const { user } = useAuthorizer()
   const [updateUserOptionsStripeID]  = useMutation(UPDATE_User_Options_StripeID)
   const [stripe, setStripe] = useState<Stripe>() 
   const [delinquent, setDelinquent] = useState<boolean>(false)
   const toast = useToast()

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
            console.log(list)
            if(list.data.length == 0){
               console.log(list.data)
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
               console.log(createdCustomer)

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
      const checkStripeUser = await stripe?.customers.list({email: user.email}).then((data)=>{

      })
      // if(user){
      //    
      // }
   }

   return (
      <Box>
         <Header title="Dashboard | Telow" />
         <Flex gap={15} p={'15px'} justifyContent={'space-between'} pb={0} borderBottom={'solid 1px #e8e8e8'} >
            <Heading m={0} size={'lg'}>
               Instances
            </Heading>
            {!delinquent && (
               <Flex mb={3} textAlign={'end'}>
                  <AddInstance />
               </Flex>
            )}
         </Flex>
         <Divider borderColor={'blackAlpha.200'} />
         {!delinquent ? (
         <Grid templateColumns='repeat(12, 1fr)' gap={5} style={{backgroundColor: '#f7f7f7'}} height={'100vh'} p={'25px'} gridTemplateRows={'min-content'}>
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
         ):(
            <>
               <Navigate to={'settings/billing'} />
            </>
         )}
      </Box>
   )
};

export default Dahsboard;


