import React, { FC, useEffect, useState } from 'react';
import {PaymentElement} from '@stripe/react-stripe-js';
import {useStripe, useElements} from '@stripe/react-stripe-js'
import { Button, useToast } from '@chakra-ui/react';
import Stripe from 'stripe';
import { UserOptions } from '../../API/Model/UserOptions.model';
import { useGetUserOptions } from '../../API/Hooks/UserOptions';

interface CheckoutFormProps {}

const CheckoutForm: FC<CheckoutFormProps> = (props) => {
  const stripe = useStripe()
  const elements = useElements()
  const [message, setMessage] = useState<string>()
  const [isProcessing, setIsProcessing] = useState<boolean>()
  const [s, setS] = useState<Stripe>() 
  const toast = useToast()
  const userOptions: UserOptions = useGetUserOptions();

  useEffect(()=>{
    if(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY && process.env.REACT_APP_STRIPE_SECRET_KEY){
      setS(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
          apiVersion: '2023-08-16',
      }))
    }
  }, [userOptions])
  
  const handleSubmit = async (e: any) => {
    e.preventDefault()
    if(!stripe || !elements){
      return;
    }

    setIsProcessing(true)
    const {error, setupIntent} = await stripe.confirmSetup({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}${window.location.pathname}`
      },
      redirect: 'if_required'
    })

    if(error){
      toast({
        title: 'Payment Failed',
        description: error.message,
        status: 'error',
        duration: 9000,
        isClosable: true,
      })
      setIsProcessing(false)
      setIsProcessing(false)
    }else if(setupIntent && setupIntent.status === 'succeeded'){
      toast({
        title: 'Payment',
        description: setupIntent.status,
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      window.location.reload()
      setIsProcessing(false)
    }else{
      setMessage('Unexpected Status.')
    }
  }

  return (
    <form id="payment-form" onSubmit={handleSubmit}>
      <PaymentElement id="payment-element" />
      <Button
        disabled={isProcessing || !stripe || !elements}
        mt={4}
        id="submit"
        backgroundColor={'#A1FE01'}
        isLoading={isProcessing}
        type='submit'
      >
         {isProcessing ? "Processing ... " : "Add Payment Method"}
      </Button>
      {/* Show any error or success messages */}
      {message && <div id="payment-message">{message}</div>}
    </form>
  )
};

export default CheckoutForm;
