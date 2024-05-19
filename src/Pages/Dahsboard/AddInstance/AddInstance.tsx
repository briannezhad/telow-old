import './AddInstance.scss';
import {
  Button,
  useToast,
  FormControl,
  FormHelperText,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  useDisclosure,
  Spinner,
  Box,
} from '@chakra-ui/react';
import { FC, FormEventHandler, useEffect, useState } from 'react';
import { Form, useNavigate } from 'react-router-dom';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { useMutation } from '@apollo/client';
import Stripe from 'stripe';
import { useTour } from '@reactour/tour';
import { StripeError } from '@stripe/stripe-js';

import { CiCirclePlus } from 'react-icons/ci';
import {
  CreateInstanceQuery,
  GetInstancesQuery,
} from '../../../API/GraphQL/InstancesGraphQL';
import { Instances } from '../../../API/Model/InstancesModel';

interface AddInstanceProps {
  text?: string;
}

const AddInstance: FC<AddInstanceProps> = ({ text }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [domain, setDomain] = useState<string>('');
  const [createInstance, { loading }] = useMutation(CreateInstanceQuery);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [stripe, setStripe] = useState<Stripe>();
  const { user } = useAuthorizer();
  const toast = useToast();
  const { setCurrentStep } = useTour();
  const navigate = useNavigate();

  const dnsLookup = async (dnsDomain: string) => {
    const url = `https://dns.google/resolve?name=${dnsDomain}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      return data;
    } catch (error) {
      return `DNS Lookup failed: ${error}`;
    }
  };

  useEffect(() => {
    if (
      import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY &&
      import.meta.env.VITE_STRIPE_SECRET_KEY
    ) {
      setStripe(
        new Stripe(import.meta.env.VITE_STRIPE_SECRET_KEY, {
          apiVersion: '2023-08-16',
        })
      );
    }
  }, []);

  const createInstanceSubscription = async (stripeCustomer: string) => {
    try {
      const domainExist = await dnsLookup(
        domain.replace(/^(https?:\/\/)/, '')
      ).then((data) => data.Status);

      if (domainExist !== 0) {
        toast({
          title: 'Check your domain, and make sure it is correct.',
          description:
            'Your domain might not be registered or have standard DNS record (example: A record setup).',
          status: 'error',
          duration: 9000,
          isClosable: true,
        });
        setDomain('');
        setFormSubmitted(false);
        return;
      }
      await stripe?.customers
        .retrieve(stripeCustomer)
        .then(async (response: unknown) => {
          const customer = response as Stripe.Customer;
          if (
            customer.invoice_settings.default_payment_method ||
            customer.balance < -4999 ||
            (customer.discount?.coupon?.amount_off ?? 0) >= 5000
          ) {
            if (stripe && domain) {
              await stripe.subscriptions
                .create({
                  customer: stripeCustomer,
                  items: [
                    {
                      price: import.meta.env
                        .VITE_STRIPE_CURRENT_PRICE as string,
                    },
                  ],
                  payment_settings: {
                    save_default_payment_method: 'on_subscription',
                    payment_method_types: ['card'],
                  },
                  proration_behavior: 'create_prorations',
                  trial_period_days: 14,
                  metadata: {
                    domain,
                  },
                })
                .then(async (data: Stripe.Subscription) => {
                  try {
                    createInstance({
                      variables: {
                        domain,
                        user_id: user?.id,
                        subscription_id: data.id,
                      },
                      async onCompleted(instance: Instances) {
                        if (instance) {
                          onClose();
                          setDomain('');
                          setFormSubmitted(false);
                          setTimeout(() => {
                            setCurrentStep(3);
                          }, 500);
                          toast({
                            title: 'Instance Added',
                            description:
                              'You have successfully added your instance.',
                            status: 'success',
                            duration: 9000,
                            isClosable: true,
                          });
                        }
                        navigate('/');
                      },
                      onError(error) {
                        console.error(error);
                      },
                      refetchQueries: [
                        {
                          query: GetInstancesQuery,
                        },
                      ],
                    });
                  } catch (error: unknown) {
                    onClose();
                    setDomain('');
                    setFormSubmitted(false);
                    await stripe.subscriptions.cancel(data.id);
                    toast({
                      title: 'Failed to Add Instance.',
                      description: error as string,
                      status: 'error',
                      duration: 9000,
                      isClosable: true,
                    });
                  }
                })
                .catch((error: StripeError) => {
                  onClose();
                  setDomain('');
                  setFormSubmitted(false);
                  if (error.code === 'resource_missing') {
                    toast({
                      title: 'Payment Issue',
                      description: error.message,
                      status: 'error',
                      duration: 9000,
                      isClosable: true,
                    });
                  }
                });
            } else {
              return null;
            }
          } else {
            onClose();
            setDomain('');
            setFormSubmitted(false);
            navigate('/settings/billing');
            toast({
              title: 'Apply Balance Credit / Set Default Payment',
              description:
                'Balance credit or default payment require in order to create a new instance.',
              status: 'error',
              duration: 9000,
              isClosable: true,
            });
          }
          return null;
        });
    } catch (error) {
      toast({
        title: 'Failed to Add Instance.',
        description: error as string,
        status: 'error',
        duration: 9000,
        isClosable: true,
      });
    }
  };

  const onSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    setFormSubmitted(true);
    e.preventDefault();
    const checkStripeUser = await stripe?.customers.list({
      email: user?.email,
    });
    if (checkStripeUser) {
      createInstanceSubscription(checkStripeUser?.data[0].id);
    }
  };

  const onChangeDomain = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value.trim();
    setDomain(inputValue);
  };

  return (
    <>
      <Button
        size="md"
        zIndex={0}
        onClick={() => {
          onOpen();
          setCurrentStep(2);
        }}
        variant="outline"
        background="white"
        boxShadow="sm"
        className="addInstance"
      >
        {text}
        <Box ml={text ? 2 : 0}>
          <CiCirclePlus />
        </Box>
      </Button>
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(10px)" />
        {loading && <Spinner />}
        <ModalContent mx={5} className="addInstanceInput">
          <ModalBody p={0}>
            <Form onSubmit={(e) => onSubmit(e)}>
              <FormControl>
                <Input
                  disabled={formSubmitted}
                  type="url"
                  placeholder="Enter your project url. | https://example.com"
                  height={50}
                  borderRadius={0}
                  onChange={onChangeDomain}
                />
                <Button
                  width="100%"
                  borderRadius={0}
                  type="submit"
                  isDisabled={domain!.length === 0 || formSubmitted}
                  bg={domain!.length === 0 ? 'gray.300' : '#E8FFBE'}
                >
                  Create
                </Button>
                <FormHelperText p={4} pt={2}>
                  Please include &ldquo;https://&ldquo; or
                  &ldquo;http://&ldquo;.
                </FormHelperText>
              </FormControl>
            </Form>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default AddInstance;
