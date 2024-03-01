import { FC, useEffect, useState } from 'react';
import './Dashboard.scss';
import {
  Grid,
  GridItem,
  Heading,
  Divider,
  useToast,
  Box,
  Text,
  List,
  Select,
} from '@chakra-ui/react';
import {
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from 'react-router-dom';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import Stripe from 'stripe';
import { ApolloError, useMutation } from '@apollo/client';
import Lottie from 'lottie-react';
import { ChevronDownIcon } from '@chakra-ui/icons';
import { HiOutlineDocumentText } from 'react-icons/hi2';
import { User } from '@authorizerdev/authorizer-js';
import Header from '../../Shared/Header/Header';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { useGetInstances } from '../../API/Hooks/InstancesHook';
import { Instances } from '../../API/Model/InstancesModel';
import useActiveInstanceStore from '../../States/instancesStore';
import {
  GetUserOptionsQuery,
  CreateUserOptionsWithStripeIdQuery,
} from '../../API/GraphQL/UserOptionsGraphQL';
import RobotSwing from '../../Assets/lotties/robot-swing.json';
import Rocket from '../../Assets/lotties/Rocket.json';
import MenuSidebar from '../../Shared/SideMenu/SideMenu';
import Instance from './Instance/Instance';
import InstanceSettings from './Instance/InstanceSettings/InstanceSettings';
import DataPoints from './DataPoints/DataPoints';
import HistoryChart from './HistoryChart/HistoryChart';
import { Bug } from '../../API/Model/BugsModel';
import Connects from './Connects/Connects';
import Chat from './Chat/Chat';
import DataStreams from './DataStreams/DataStreams';

interface DashboardProps {}

const Dashboard: FC<DashboardProps> = () => {
  const { user } = useAuthorizer();
  const instances = useGetInstances();
  const addActiveInstance = useActiveInstanceStore(
    (state) => state.addInstance
  );
  const [updateUserOptionsStripeID] = useMutation(
    CreateUserOptionsWithStripeIdQuery
  );
  const [, setStripe] = useState<Stripe | null>(null);
  const [delinquent, setDelinquent] = useState<boolean>(false);
  const toast = useToast();
  const navigate = useNavigate();
  const [selectedInstanceId, setSelectedInstanceId] = useState<string>('');
  const [selectedInstance, setSelectedInstance] = useState<
    Instances | undefined
  >(undefined);
  const { id: instanceIdFromUrl } = useParams<{ id: string }>();

  useEffect(() => {
    const createStripeCustomer = async (
      user_data: User,
      stripeInstance: Stripe
    ) => {
      try {
        const params: Stripe.CustomerCreateParams = {
          metadata: {
            user_id: user_data!.id,
            phone: user_data!.phone_number as string,
            user_method: user_data!.signup_methods,
          },
          name: `${user_data!.given_name} ${user_data.family_name}`,
          email: user_data.email,
        };

        const createdCustomer = await stripeInstance.customers.create(params);
        if (createdCustomer) {
          updateUserOptionsStripeID({
            variables: {
              stripeId: createdCustomer.id,
              user_id: user!.id,
            },
            onCompleted() {
              toast({
                title: 'Welcome to Telow!',
                status: 'success',
                duration: 9000,
                isClosable: true,
              });
            },
            onError(error: ApolloError) {
              console.error(error);
            },
            refetchQueries: [{ query: GetUserOptionsQuery }],
          });
        }
      } catch (error) {
        console.error(error);
      }
    };

    const initializeStripeCustomer = async (
      user_data: User,
      stripeInstance: Stripe
    ) => {
      try {
        const list = await stripeInstance.customers.list({
          email: user_data!.email,
        });
        if (list.data.length === 0) {
          createStripeCustomer(user_data, stripeInstance);
        } else {
          setDelinquent(list.data[0].delinquent as boolean);
        }
      } catch (error) {
        console.error(error);
      }
    };
    if (user && import.meta.env.VITE_STRIPE_SECRET_KEY) {
      const stripeInstance = new Stripe(
        import.meta.env.VITE_STRIPE_SECRET_KEY,
        {
          apiVersion: '2023-08-16',
        }
      );
      setStripe(stripeInstance);
      initializeStripeCustomer(user, stripeInstance);
    }
  }, [toast, updateUserOptionsStripeID, user]);

  useEffect(() => {
    if (instances) {
      if (instanceIdFromUrl) {
        const instanceToSelect = instances.find(
          (instance) => instance.id === instanceIdFromUrl
        );
        setSelectedInstance(instanceToSelect);
        if (instanceToSelect) {
          setSelectedInstanceId(instanceToSelect.id);
          addActiveInstance(instanceToSelect);
        }
      } else if (instances.length > 0) {
        const firstInstanceId = instances[0].id;
        setSelectedInstanceId(firstInstanceId);
        addActiveInstance(instances[0]);
        navigate(`instance/${firstInstanceId}/chat`);
      }
    }
  }, [instances, instanceIdFromUrl, addActiveInstance, navigate]);

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const instanceId = event.target.value;
    setSelectedInstanceId(instanceId);
    const sInstance = instances?.find((instance) => instance.id === instanceId);
    setSelectedInstance(sInstance);
    if (sInstance) {
      addActiveInstance(sInstance);
      navigate(`instance/${instanceId}/chat`);
    }
  };

  return (
    <Box>
      <Header title="Dashboard | Telow" />
      <Divider borderColor="blackAlpha.200" />
      {!delinquent ? (
        <Grid
          templateColumns="repeat(24, 1fr)"
          height="96.2vh"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <GridItem
            colSpan={{ base: 24, md: 1 }}
            overflowY="scroll"
            as="aside"
            justifyContent="space-between"
            borderRight="1px solid #ccc"
            py="30px"
            alignItems={{ base: 'left' }}
            px={{ base: '30px', md: '0px' }}
          >
            <MenuSidebar
              divider
              menuItems={[]}
              notificationMenu
              enablePopover
              bottomIcons={[
                {
                  name: 'Documentation',
                  icon: HiOutlineDocumentText,
                  route: 'https://docs.telow.com/s/start',
                  handler: () => {},
                  external: true,
                },
              ]}
            />
          </GridItem>
          <GridItem
            colSpan={{ base: 6 }}
            overflowY="auto"
            className="Instances"
            borderRight="1px solid #e3e3e3"
          >
            <Box pt={5} px={3}>
              <AddInstance />
            </Box>
            <List p={3} spacing={5}>
              {instances && instances?.length > 0 ? (
                <Select
                  icon={<ChevronDownIcon />}
                  value={selectedInstanceId}
                  onChange={handleSelectChange}
                  variant="outline"
                  fontWeight="600"
                  background="white"
                  boxShadow="lg"
                  _hover={{ borderColor: 'gray.400' }}
                  _focus={{ borderColor: 'blue.500' }}
                  size="md"
                  w="auto"
                >
                  {instances &&
                    instances.map((instance: Instances) => {
                      return instance.status === 'active' ? (
                        <option key={instance.id} value={instance.id}>
                          {instance.domain}
                        </option>
                      ) : null;
                    })}
                </Select>
              ) : (
                <GridItem colSpan={{ base: 12 }}>
                  <Box
                    style={{
                      textAlign: 'center',
                      display: 'inline-block',
                      width: '100%',
                    }}
                  >
                    <Box height="100%" display="inline-block" mt={10}>
                      <Lottie
                        style={{
                          width: '60%',
                          zIndex: -1,
                          overflow: 'hidden',
                          display: 'inline-block',
                        }}
                        animationData={RobotSwing}
                        loop
                      />
                      <Heading fontSize="xl" fontWeight="600">
                        No Instance Added.
                      </Heading>
                      <Text mt={2}>
                        Add your first Telow Instance to start tracking bugs.
                      </Text>
                    </Box>
                  </Box>
                </GridItem>
              )}
            </List>
            {selectedInstance && (
              <>
                <Box mt={5}>
                  <DataPoints instance={selectedInstance} />
                </Box>
                <Box mt={5}>
                  <HistoryChart
                    data={selectedInstance?.bugs as unknown as Bug[]}
                  />
                </Box>
                <Divider mt={8} />
                <Box mt={5}>
                  <Connects />
                </Box>
              </>
            )}
          </GridItem>
          <GridItem colSpan={{ base: selectedInstance ? 12 : 17 }} pl={0}>
            {instances && instances?.length > 0 && selectedInstance ? (
              <Routes>
                <Route path="*" element={<Instance />} />
                <Route path="instance/:id/*" element={<Instance />}>
                  <Route
                    path="chat"
                    element={<Chat instance={selectedInstance} />}
                  />
                  <Route path="settings" element={<InstanceSettings />} />
                </Route>
              </Routes>
            ) : (
              <Box
                style={{
                  textAlign: 'center',
                  display: 'inline-block',
                  width: '100%',
                }}
              >
                <Box height="100%" display="inline-block" mt={10}>
                  <Lottie
                    style={{
                      width: '30%',
                      zIndex: -1,
                      overflow: 'hidden',
                      display: 'inline-block',
                    }}
                    animationData={Rocket}
                    loop
                  />
                  <Heading fontSize="xl" fontWeight="600">
                    Set up your initial Instance and embark on your Telow AI
                    adventure.
                  </Heading>
                  <Text mb={7} mt={2}>
                    Add your first Telow Instance to start using Telow.
                  </Text>
                  <AddInstance />
                </Box>
              </Box>
            )}
          </GridItem>
          {selectedInstance && (
            <GridItem colSpan={{ base: 5 }} background="#000">
              <DataStreams instanceId={selectedInstance?.id as string} />
            </GridItem>
          )}
        </Grid>
      ) : (
        <Navigate to="settings/billing" />
      )}
    </Box>
  );
};

export default Dashboard;
