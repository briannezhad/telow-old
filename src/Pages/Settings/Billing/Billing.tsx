import React, { FC, useEffect, useState } from 'react';
import { Box, Grid, GridItem } from '@chakra-ui/react';
import Stripe from 'stripe';
import { UserOptions } from '../../../API/Model/UserOptions.model';
import { useGetUserOptions } from '../../../API/Hooks/UserOptions';
import {Elements} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import CheckoutForm from '../../../Components/CheckoutForm/CheckoutForm';
import PaymentMethods from '../../../Components/PaymentMethods/PaymentMethods';

interface BillingProps {}

const Billing: FC<BillingProps> = () => {
  const userOptions: UserOptions = useGetUserOptions();
  const [stripePromise, setStripePromise] = useState<any>(null);
  const [clientSecret, setClientSecret] = useState('');
  const [stripe, setStripe] = useState<Stripe>() 


  const createPaymentIntent = async () => {
    try {
      const setuptIntent = await stripe?.setupIntents.create({
        customer: userOptions.stripeId,
        automatic_payment_methods: { enabled: true },
      })
      if(setuptIntent){
        setClientSecret(setuptIntent.client_secret as string);
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
      if(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY && process.env.REACT_APP_STRIPE_SECRET_KEY){
        setStripe(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
            apiVersion: '2023-08-16',
        }))
        setStripePromise(loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY))
      }
  }, [userOptions])

  useEffect(()=>{
    createPaymentIntent()
  }, [stripePromise])
  

  return (
    <Grid templateColumns='repeat(12, 1fr)' mt={5} gap={5} px={5}>
      <GridItem colSpan={{base: 12, md: 5}}>
        <Box>
          {stripePromise && clientSecret && (
            <Elements stripe={stripePromise} options={{clientSecret}}>
              <CheckoutForm />
            </Elements>
          )}
        </Box>
      </GridItem>
      <GridItem colSpan={{base: 12, md: 4}}>
        <Box>
          <PaymentMethods />
        </Box>
      </GridItem>
    </Grid>
  )
}

export default Billing;
