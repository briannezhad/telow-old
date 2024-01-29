import React, { FC, useEffect, useState } from 'react';
import { Box, Divider, Grid, GridItem } from '@chakra-ui/react';
import Stripe from 'stripe';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import CheckoutForm from './CheckoutForm/CheckoutForm';
import PaymentMethods from './PaymentMethods/PaymentMethods';
import AccountBalance from './AccountBalance/AccountBalance';

interface BillingProps {}

const Billing: FC<BillingProps> = () => {
  const [stripePromise, setStripePromise] = useState<
    PromiseLike<Stripe | null> | Stripe | null
  >();
  const [clientSecret, setClientSecret] = useState('');
  const [stripeCustomer, setStripeCustomer] = useState<Stripe.Customer>();
  const [stripe, setStripe] = useState<Stripe>();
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
      loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)
        .then((iStripe) => {
          if (iStripe) {
            setStripePromise(
              iStripe as unknown as Stripe | PromiseLike<Stripe | null> | null
            );
          }
        })
        .catch((error) => console.error('Error loading Stripe:', error));
    }
  }, []);

  useEffect(() => {
    const createPaymentSetupGetBalance = async () => {
      const checkStripeUser = await stripe?.customers.list({
        email: user?.email,
      });
      if (checkStripeUser) {
        setStripeCustomer(checkStripeUser?.data[0]);
        try {
          const setuptIntent = await stripe?.setupIntents.create({
            customer: checkStripeUser?.data[0]?.id,
            automatic_payment_methods: { enabled: true },
          });
          if (setuptIntent) {
            setClientSecret(setuptIntent.client_secret as string);
          }
        } catch (error) {
          console.log(error);
        }
      }
    };
    createPaymentSetupGetBalance();
  }, [stripe?.customers, stripe?.setupIntents, stripePromise, user?.email]);

  return (
    <Grid templateColumns="repeat(12, 1fr)" mt={5} gap={5} px={5}>
      <GridItem colSpan={{ base: 12, md: 5 }}>
        <Box>
          {stripePromise && clientSecret && (
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm />
            </Elements>
          )}
        </Box>
      </GridItem>
      <GridItem colSpan={{ base: 12, md: 4 }}>
        <Box>
          <AccountBalance customer={stripeCustomer} />
          <Divider my={6} />
          <PaymentMethods />
        </Box>
      </GridItem>
    </Grid>
  );
};

export default Billing;
