import { FC, useEffect, useState } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import { Grid, GridItem, Heading, Divider, Flex, useToast} from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Link } from 'react-router-dom';
import { useGetInstances } from '../../API/Hooks/Instances';
import { Instances } from '../../API/Model/Instances.model';
import InstanceCards from '../../Components/InstanceCards/InstanceCards';
import CopyAccountID from '../../Components/CopyAccountID/CopyAccountID';
import {useActiveInstanceStore}from '../../States/instancesStore';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import Stripe from 'stripe';
import { useMutation } from '@apollo/client';
import { GET_User_Options, UPDATE_User_Options_StripeID } from '../../API/GraphQL/UserOptions.ql';

interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   const instances: Instances[] | undefined = useGetInstances();
   const addActiveInstance = useActiveInstanceStore((state) => state.addInstance)
   const { user } = useAuthorizer()
   const [updateUserOptionsStripeID]  = useMutation(UPDATE_User_Options_StripeID)
   const [stripe, setStripe] = useState<Stripe>() 
   const toast = useToast()


   useEffect(()=>{
      if(process.env.REACT_APP_STRIPE_SECRET_KEY){
         setStripe(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
            apiVersion: '2023-08-16',
         }))
         
         if(user && stripe){
            createStriperCustomer(user)
         }
      }
   }, [])

   const createStriperCustomer = async (user: any) => {
      if(user){
         const checkStripeUser = await stripe?.customers.list({email: user?.email})
         if(checkStripeUser?.data.length == 0){
            const params: Stripe.CustomerCreateParams = {
               metadata: {
                  user_id: user.id,
                  phone: user.phone_number,
                  user_method: user.signup_methods
               },
               name: `${user.given_name} ${user.family_name}`,
               email: user.email
            };

            if(stripe){
               const customer: Stripe.Customer = await stripe.customers.create(params);
               if(customer){
                  updateUserOptionsStripeID({variables: {
                     stripeId: customer.id,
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
               ]})
               }
            }
         }

      }
   }

   return (
      <div>
         <Header title="Dashboard | Telow" />
         <Flex gap={15} p={'15px'} justifyContent={'space-between'} pb={0}>
            <Heading m={0} size={'lg'}>
               Instances
            </Heading>
            <Flex mb={3} textAlign={'end'} >
               <CopyAccountID />
               <AddInstance />
            </Flex>
         </Flex>
         <Divider borderColor={'blackAlpha.200'} />
         <Grid templateColumns='repeat(12, 1fr)' gap={5} p={'15px'}>
            {instances &&  instances.map((instance: Instances)=>{
               return (
                  <GridItem key={instance.id} colSpan={{base: 12, md: 6, lg: 4, xl: 3}}>
                     <Link to={`/instance/${instance.id}/bugs`} onClick={()=>addActiveInstance(instance)}>
                        <InstanceCards instance={instance} />
                     </Link>
                  </GridItem>
               )
            })}
         </Grid>
      </div>
   )
};

export default Dahsboard;


