import React, { FC, useEffect, useState } from 'react';
import Stripe from 'stripe';
import { PaymentMethod } from '@stripe/stripe-js';
import {
  Box,
  Card,
  CardBody,
  Flex,
  Heading,
  Text,
  Button,
  useToast,
} from '@chakra-ui/react';
import { BsCreditCard2Back } from 'react-icons/bs';
import { MdCreditCardOff } from 'react-icons/md';
import { useAuthorizer } from '@authorizerdev/authorizer-react';

interface PaymentMethodsProps {}

const PaymentMethods: FC<PaymentMethodsProps> = () => {
  const [stripe, setStripe] = useState<Stripe>();
  const [paymentMethodList, setPaymentMethodList] = useState<PaymentMethod[]>(
    []
  );
  const [methodRemoveRequest, setMethodRemoveRequest] = useState<unknown>();
  const [stripeCustomer, setStripeCustomer] = useState<Stripe.Customer>();
  const [defaultPaymentTo, setDefaultPaymentTo] =
    useState<Stripe.Response<Stripe.Customer>>();
  const toast = useToast();
  const { user } = useAuthorizer();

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
  }, [methodRemoveRequest]);

  useEffect(() => {
    if (stripe && user) {
      const getpaymentMethodList = async () => {
        const checkStripeUser = await stripe?.customers.list({
          email: user?.email,
        });
        if (checkStripeUser) {
          try {
            if (stripe) {
              const paymentMethods = await stripe?.paymentMethods.list({
                customer: checkStripeUser?.data[0]?.id,
              });

              const sCustomer = await stripe.customers.retrieve(
                checkStripeUser?.data[0]?.id
              );
              setStripeCustomer(sCustomer as Stripe.Customer);

              if (paymentMethods) {
                setPaymentMethodList(paymentMethods?.data as PaymentMethod[]);
              }
            }
          } catch (error) {
            console.log(error);
          }
        }
      };
      getpaymentMethodList();
    }
  }, [methodRemoveRequest, stripe, defaultPaymentTo, user]);

  const setDefaultPayment = async (id: string) => {
    const checkStripeUser = await stripe?.customers.list({
      email: user?.email,
    });
    if (checkStripeUser && stripe) {
      try {
        await stripe.customers
          .update(checkStripeUser?.data[0]?.id, {
            invoice_settings: {
              default_payment_method: id,
            },
          })
          .then((data: Stripe.Response<Stripe.Customer>) => {
            if (data) {
              setDefaultPaymentTo(data);
              toast({
                title: 'Default Payment Changed.',
                status: 'success',
                duration: 9000,
                isClosable: true,
              });
            }
          });
      } catch (error: unknown) {
        console.log(error);
      }
    }
  };

  const deAttachedPaymentMethod = async (id: string) => {
    if (stripe) {
      const paymentMethod = await stripe.paymentMethods.detach(id);
      setMethodRemoveRequest(paymentMethod);
    }
  };

  return (
    <Box pl={{ base: 0, md: 6 }}>
      <Heading size="sm">Active Payments</Heading>
      <small>Default payment is required on account to create instances.</small>
      {paymentMethodList ? (
        <Box mt={4}>
          {paymentMethodList?.map((method: PaymentMethod) => {
            return (
              <Card
                key={method.id}
                mb={3}
                style={{
                  backgroundColor:
                    stripeCustomer!.invoice_settings.default_payment_method ===
                    method.id
                      ? '#A1FE01'
                      : 'white',
                }}
              >
                <CardBody>
                  <Flex alignItems="center" justifyContent="space-between">
                    <Box>
                      <Flex alignItems="center">
                        <Box mr={4}>
                          <BsCreditCard2Back />
                        </Box>
                        <Text fontWeight="bold" textTransform="uppercase">
                          {method.card?.brand}
                        </Text>{' '}
                        /
                        <Text ml={3} fontFamily="monospace">
                          xxxx {method.card?.last4}
                        </Text>
                      </Flex>
                    </Box>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        deAttachedPaymentMethod(method.id);
                      }}
                    >
                      <MdCreditCardOff />
                    </Button>
                    {stripeCustomer!.invoice_settings.default_payment_method !==
                      method.id && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setDefaultPayment(method.id);
                        }}
                      >
                        Make Default
                      </Button>
                    )}
                  </Flex>
                </CardBody>
              </Card>
            );
          })}
        </Box>
      ) : (
        <>No payment Method Attached to your account.</>
      )}
    </Box>
  );
};

export default PaymentMethods;
