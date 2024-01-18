import { FC, useEffect, useState } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import { Grid, GridItem, Heading, Divider, Flex, useToast, Box, Text, List, ListItem, Input} from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useGetInstances } from '../../API/Hooks/Instances';
import { Instances } from '../../API/Model/Instances.model';
import InstanceCards from './InstanceCards/InstanceCards';
import {useActiveInstanceStore}from '../../States/instancesStore';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import Stripe from 'stripe';
import { useMutation } from '@apollo/client';
import { GET_User_Options, CREATE_User_Options_With_StripeID } from '../../API/GraphQL/UserOptions.ql';
import Lottie from 'lottie-react';
import RobotSwing from '../../assets/lotties/robot-swing.json'
import Rocket from '../../assets/lotties/Rocket.json'
import MenuSidebar from '../../Components/MenuSidebar/MenuSidebar';
import Instance from './Instance/Instance';
import BugDetails from './Instance/Bugs/BugInfo/BugDetails/BugDetails';
import BugInfo from './Instance/Bugs/BugInfo/BugInfo';
import Bugs from './Instance/Bugs/Bugs';
import InstanceSettings from './Instance/InstanceSettings/InstanceSettings';
import { useTour } from '@reactour/tour'
import { HiOutlineDocumentText } from "react-icons/hi2";



interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   const instances: Instances[] | undefined = useGetInstances();
   const addActiveInstance = useActiveInstanceStore((state) => state.addInstance)
   const { user } = useAuthorizer()
   const [updateUserOptionsStripeID]  = useMutation(CREATE_User_Options_With_StripeID)
   const [stripe, setStripe] = useState<Stripe>() 
   const [delinquent, setDelinquent] = useState<boolean>(false)
   const toast = useToast()
   const { setCurrentStep } = useTour()
   const navigate = useNavigate()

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

   useEffect(()=>{
      onLoadSelectFirstInstance()
   }, [instances])

   const onLoadSelectFirstInstance = () => {
      // if URL doesn't have instance id, select the first instance
      if(instances && instances.length > 0){
         if(!window.location.href.includes('instance')){
            addActiveInstance(instances[0])
            navigate(`instance/${instances[0].id}/bugs`)
         }
      }
   }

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


   return (
      <Box>
         <Header title="Dashboard | Telow" />
         <Divider borderColor={'blackAlpha.200'} />
         {!delinquent ? (
         <Grid templateColumns='repeat(24, 1fr)' height={'96.2vh'} style={{backgroundColor: '#FFFFFF'}} >
            <GridItem colSpan={{base: 24, md: 1}} backgroundColor={'#f3f7ff'} overflowY={'scroll'}
               as={'aside'} 
               bg={'#fff'} 
               justifyContent={'space-between'}
               borderRight={'1px solid #ccc'}
               py={'30px'}
               alignItems={{base: "left"}}
               px={{base: '30px', md: '0px'}}
               >
               <MenuSidebar divider={true} menuItems={[ 
                  // {name: 'AI', icon: PiBrainThin, route: 'AI', handler: null}
               ]} notificationMenu={true}
               bottomIcons={[
                  { name: 'Documentation', icon: HiOutlineDocumentText, route: 'https://docs.telow.com/s/start', handler: () => {}, external: true },
               ]}
               />
            </GridItem>
            <GridItem colSpan={{base: 4}}  overflowY={'auto'} className='Instances' borderRight={'1px solid #e3e3e3'}>
               <Box pt={5} px={5}>
                  <AddInstance />
               </Box>
               <List p={3} spacing={5} pt={'65px'} px={'37'}>
               {instances && instances?.length > 0 ? (
                  <>
                  {instances &&  instances.map((instance: Instances)=>{
                     return(
                        <div key={instance.id}>
                           {instance.status == "active" &&
                              <ListItem cursor={'pointer'} onClick={()=>{setCurrentStep(4)}} className='InstanceCard'> 
                                 <Link to={`instance/${instance.id}/bugs`} onClick={()=>addActiveInstance(instance)}>
                                    <InstanceCards instance={instance} />
                                 </Link>
                              </ListItem>
                           }
                        </div>
                     )
                  })}
                  </>
               ):(
                  <GridItem colSpan={{base: 12}}>
                     <Box style={{
                        textAlign: 'center',
                        display: 'inline-block',
                        width: '100%',
                     }}>
                        <Box height={'100%'}  display={'inline-block'} mt={10}>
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
                 
               </List>
            </GridItem>
            <GridItem colSpan={{base: 19}} pl={3} >
               {
                  instances && instances?.length > 0 ? (
                     <Routes>
                        <Route path="instance/:id/*" element={<Instance />}>
                           <Route path="bugs" element={<Bugs />}>
                              <Route path={`item`} element={<BugInfo bug={undefined} />}>
                                 <Route path=':id' element={<BugDetails />} />
                              </Route>
                           </Route>
                           <Route path="settings" element={<InstanceSettings />}></Route>
                        </Route>
                     </Routes>
                  ):(
                     <Box style={{
                        textAlign: 'center',
                        display: 'inline-block',
                        width: '100%',
                     }}>
                        <Box height={'100%'}  display={'inline-block'} mt={10}>
                           <Lottie
                              style={{
                                 width: '30%',
                                 zIndex: -1,
                                 overflow: "hidden",
                                 display: 'inline-block',
                              }}
                              animationData={Rocket} loop={true} />
                           <Heading fontSize={'xl'} fontWeight={'600'}>
                              Set up your initial Instance and embark on your Telow AI adventure. 
                           </Heading>
                           <Text mb={7} mt={2}>Add your first Telow Instance to start using Telow.</Text>
                           <AddInstance />
                        </Box>
                     </Box>
                  )
               }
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


