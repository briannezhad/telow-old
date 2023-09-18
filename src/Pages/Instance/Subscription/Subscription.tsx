import { Box } from '@chakra-ui/react';
import React, { FC, useEffect, useState } from 'react';
import Stripe from 'stripe';


interface SubscriptionProps {}

const Subscription: FC<SubscriptionProps> = () => {
  const [stripe, setStripe] = useState<Stripe>() 

  useEffect(()=>{
    if(process.env.REACT_APP_STRIPE_SECRET_KEY){
       setStripe(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
          apiVersion: '2023-08-16',
       }))
    }
  }, [])

  return (
    <Box px={'25px'}>
      
    </Box>
  )
}

export default Subscription;
