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
import { HiOutlineDocumentText } from 'react-icons/hi2';
import { User } from '@authorizerdev/authorizer-js';
import Header from '../../Shared/Header/Header';
import AddInstance from './AddInstance/AddInstance';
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
import DataPoints from './Instance/Widgets/Telow/DataPoints/DataPoints';
import HistoryChart from './Instance/Widgets/Telow/HistoryChart/HistoryChart';
import { Bug } from '../../API/Model/BugsModel';
import Connects from './Instance/Connects/Connects';
import Chat from './Instance/Chat/Chat';
import InstanceCard from './InstanceCard/InstanceCard';
import ChatHistory from './Instance/Chat/ChatHistory/ChatHistory';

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
  const [, setSelectedInstanceId] = useState<string>('');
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
        navigate(`instance/${firstInstanceId}/chat`, { replace: true });
      }
    }
  }, [instances, instanceIdFromUrl, addActiveInstance, navigate]);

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
            <Divider my={5} />
            <GridItem
              colSpan={{ base: 6 }}
              overflowY="auto"
              className="Instances"
              borderRight="1px solid #e3e3e3"
            >
              {instances && instances.length > 0 ? (
                <>
                  <InstanceCard instances={instances} />
                  <Divider />
                </>
              ) : (
                <Box textAlign="center">
                  <Lottie
                    style={{
                      width: '50%',
                      zIndex: -1,
                      overflow: 'hidden',
                      display: 'inline-block',
                    }}
                    animationData={RobotSwing}
                    loop
                  />
                  <Text>Create Instance to get started.</Text>
                </Box>
              )}
            </GridItem>
            {instances && instances?.length > 0 && selectedInstance && (
              <>
                <Box mt={5}>
                  <DataPoints instance={selectedInstance} />
                </Box>
                <Divider mt={8} />
                <Box mt={5}>
                  <Connects instance={selectedInstance} />
                </Box>
              </>
            )}
          </GridItem>

          {instances && instances?.length > 0 && selectedInstance ? (
            <>
              <GridItem colSpan={{ base: selectedInstance ? 12 : 17 }} pl={0}>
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
              </GridItem>
              <GridItem colSpan={{ base: 5 }} background="#131313">
                {instances && instances?.length > 0 && selectedInstance && (
                  <>
                    <Box mt={5}>
                      <HistoryChart
                        data={selectedInstance?.bugs as unknown as Bug[]}
                      />
                    </Box>
                  </>
                )}
              </GridItem>
            </>
          ) : (
            <GridItem colSpan={{ base: selectedInstance ? 12 : 17 }} pl={0}>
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
