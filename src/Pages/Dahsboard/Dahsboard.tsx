import { FC, useEffect, useState } from 'react';
import './Dashboard.scss';
import Header from '../../Shared/Header/Header';
import { Grid, GridItem, Heading, Divider, useToast, Box, Text, List, Select } from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { useGetInstances } from '../../API/Hooks/Instances';
import { Instances } from '../../API/Model/Instances.model';
import { useActiveInstanceStore } from '../../States/instancesStore';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import Stripe from 'stripe';
import { useMutation } from '@apollo/client';
import { GET_User_Options, CREATE_User_Options_With_StripeID } from '../../API/GraphQL/UserOptions.ql';
import Lottie from 'lottie-react';
import RobotSwing from '../../assets/lotties/robot-swing.json';
import Rocket from '../../assets/lotties/Rocket.json';
import MenuSidebar from '../../Components/MenuSidebar/MenuSidebar';
import Instance from './Instance/Instance';
import Bugs from './Instance/Bugs/Bugs';
import InstanceSettings from './Instance/InstanceSettings/InstanceSettings';
import { ChevronDownIcon } from '@chakra-ui/icons';
import BugDetails from './Instance/Bugs/BugInfo/BugDetails/BugDetails';
import BugInfo from './Instance/Bugs/BugInfo/BugInfo';
import { HiOutlineDocumentText } from "react-icons/hi2";
import DataPoints from './DataPoints/DataPoints';
import HistoryChart from './HistoryChart/HistoryChart';
import { Bug } from '../../API/Model/Bugs.model';
import Connects from './Connects/Connects';

interface DashboardProps {}

const Dashboard: FC<DashboardProps> = () => {
  const { user } = useAuthorizer();
  const instances = useGetInstances();
  const addActiveInstance = useActiveInstanceStore((state) => state.addInstance);
  const [updateUserOptionsStripeID] = useMutation(CREATE_User_Options_With_StripeID);
  const [stripe, setStripe] = useState<Stripe | null>(null);
  const [delinquent, setDelinquent] = useState<boolean>(false);
  const toast = useToast();
  const navigate = useNavigate();
  const [selectedInstanceId, setSelectedInstanceId] = useState<string>('');
  const [selectedInstance, setSelectedInstance] = useState<Instances | undefined>(undefined);
  const { id: instanceIdFromUrl } = useParams<{ id: string }>();

  useEffect(() => {
    if (user && process.env.REACT_APP_STRIPE_SECRET_KEY) {
      const stripeInstance = new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
        apiVersion: '2023-08-16',
      });
      setStripe(stripeInstance);
      initializeStripeCustomer(user, stripeInstance);
    }
  }, [user]);

  const initializeStripeCustomer = async (user: any, stripeInstance: Stripe) => {
    try {
      const list = await stripeInstance.customers.list({ email: user.email });
      if (list.data.length === 0) {
        createStripeCustomer(user, stripeInstance);
      } else {
        setDelinquent(list.data[0].delinquent as boolean);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const createStripeCustomer = async (user: any, stripeInstance: Stripe) => {
    try {
      const params: Stripe.CustomerCreateParams = {
        metadata: {
          user_id: user.id,
          phone: user.phone_number,
          user_method: user.signup_methods,
        },
        name: `${user.given_name} ${user.family_name}`,
        email: user.email,
      };

      const createdCustomer = await stripeInstance.customers.create(params);
      if (createdCustomer) {
        updateUserOptionsStripeID({
          variables: {
            stripeId: createdCustomer.id,
            user_id: user.id,
          },
          onCompleted(data: any) {
            toast({
              title: 'Welcome to Telow!',
              status: 'success',
              duration: 9000,
              isClosable: true,
            });
          },
          onError(error: any) {
            console.error(error);
          },
          refetchQueries: [{ query: GET_User_Options }],
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (instances) {
      if (instanceIdFromUrl) {
        // Find and select the instance by the ID from the URL
        const instanceToSelect = instances.find(instance => instance.id === instanceIdFromUrl);
        setSelectedInstance(instanceToSelect)
        if (instanceToSelect) {
          setSelectedInstanceId(instanceToSelect.id);
          addActiveInstance(instanceToSelect);
        }
      } else if (instances.length > 0) {
        // If no ID in the URL, select the first instance
        const firstInstanceId = instances[0].id;
        setSelectedInstanceId(firstInstanceId);
        addActiveInstance(instances[0]);
        navigate(`instance/${firstInstanceId}/bugs`);
      }
    }
  }, [instances, instanceIdFromUrl, addActiveInstance, navigate]);

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const instanceId = event.target.value;
    setSelectedInstanceId(instanceId);
    const selectedInstance = instances?.find((instance) => instance.id === instanceId);
    setSelectedInstance(selectedInstance)
    if (selectedInstance) {
      addActiveInstance(selectedInstance);
      navigate(`instance/${instanceId}/bugs`);
    }
  };

   return (
      <Box>
         <Header title="Dashboard | Telow" />
         <Divider borderColor={'blackAlpha.200'} />
         {!delinquent ? (
         <Grid templateColumns='repeat(24, 1fr)' height={'96.2vh'} style={{backgroundColor: '#FFFFFF'}} >
            <GridItem colSpan={{base: 24, md: 1}} backgroundColor={'#f3f7ff'} overflowY={'scroll'}
               as={'aside'} 
               bg={'#000'} 
               justifyContent={'space-between'}
               borderRight={'1px solid #ccc'}
               py={'30px'}
               alignItems={{base: "left"}}
               px={{base: '30px', md: '0px'}}
               >
               <MenuSidebar 
                  divider={true} 
                  menuItems={[]} 
                  notificationMenu={true}
                  bottomIcons={[
                     { name: 'Documentation', icon: HiOutlineDocumentText, route: 'https://docs.telow.com/s/start', handler: () => {}, external: true },
                  ]}
                  iconColor='#ffffff'
                  popOverBackgroundColor='#000000'
               />
            </GridItem>
            <GridItem colSpan={{base: 6}}  overflowY={'auto'} className='Instances' borderRight={'1px solid #e3e3e3'}>
               <Box pt={5} px={3}>
                  <AddInstance />
               </Box>
               <List p={3} spacing={5}>
               {instances && instances?.length > 0 ? (
               <Select
                  icon={<ChevronDownIcon />}
                  value={selectedInstanceId}
                  onChange={handleSelectChange}
                  variant='outline'
                  fontWeight={'600'}
                  background={'white'}
                  boxShadow={'lg'}
                  _hover={{ borderColor: 'gray.400' }}
                  _focus={{ borderColor: 'blue.500' }}
                  size="md"
                  w="auto"
               >
                  {instances && instances.map((instance: Instances) => {
                     return instance.status === "active" ? (
                        <option key={instance.id} value={instance.id}>
                           {instance.domain}
                        </option>
                     ) : null;
                  })}
               </Select>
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

               <Box mt={5}>
                  <DataPoints instance={selectedInstance} />
               </Box>
               <Box mt={5}>
                  <HistoryChart data={selectedInstance?.reports as unknown as Bug[]} />
               </Box>
               <Divider mt={8} />
               <Box mt={5}>
                  <Connects />
               </Box>
            </GridItem>
            <GridItem colSpan={{base: 17}} pl={3} >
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

export default Dashboard;


