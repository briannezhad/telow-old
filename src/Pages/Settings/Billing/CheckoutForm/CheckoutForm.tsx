import React, { FC, FormEventHandler, useState } from 'react';
import {
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { Button, useToast } from '@chakra-ui/react';

interface CheckoutFormProps {}

const CheckoutForm: FC<CheckoutFormProps> = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState<string>();
  const [isProcessing, setIsProcessing] = useState<boolean>();
  const toast = useToast();

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);
    const { error, setupIntent } = await stripe.confirmSetup({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}${window.location.pathname}`,
      },
      redirect: 'if_required',
    });

    if (error) {
      toast({
        title: 'Payment Failed',
        description: error.message,
        status: 'error',
        duration: 9000,
        isClosable: true,
      });
      setIsProcessing(false);
      setIsProcessing(false);
    } else if (setupIntent && setupIntent.status === 'succeeded') {
      toast({
        title: 'Payment',
        description: setupIntent.status,
        status: 'success',
        duration: 9000,
        isClosable: true,
      });
      window.location.reload();
      setIsProcessing(false);
    } else {
      setMessage('Unexpected Status.');
    }
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit}>
      <PaymentElement id="payment-element" />
      <Button
        disabled={isProcessing || !stripe || !elements}
        mt={4}
        id="submit"
        backgroundColor="#A1FE01"
        isLoading={isProcessing}
        type="submit"
      >
        {isProcessing ? 'Processing ... ' : 'Add Payment Method'}
      </Button>
      {/* Show any error or success messages */}
      {message && <div id="payment-message">{message}</div>}
    </form>
  );
};

export default CheckoutForm;
