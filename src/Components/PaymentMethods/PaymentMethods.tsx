import React, { FC, useEffect, useState } from 'react';
import Stripe from 'stripe';
import { useGetUserOptions } from '../../API/Hooks/UserOptions';
import { UserOptions } from '../../API/Model/UserOptions.model';
import { PaymentMethod } from '@stripe/stripe-js';
import { Box, Card, CardBody, Flex, Heading, Text, Button, useToast } from '@chakra-ui/react';
import { BsCreditCard2Back } from 'react-icons/bs';
import {MdCreditCardOff} from 'react-icons/md'

interface PaymentMethodsProps {}

const PaymentMethods: FC<PaymentMethodsProps> = () => {
  const userOptions: UserOptions = useGetUserOptions();
  const [stripe, setStripe] = useState<Stripe>() 
  const [paymentMethodList, setPaymentMethodList] = useState<PaymentMethod[]>([])
  const [methodRemoveRequest, setMethodRemoveRequest] = useState<any>()
  const [stripeCustomer, setStripeCustomer] = useState<any>()
  const [defaultPaymentTo, setDefaultPaymentTo] = useState<any>()
  const toast = useToast()
  
  useEffect(()=>{
    if(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY && process.env.REACT_APP_STRIPE_SECRET_KEY){
      setStripe(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
          apiVersion: '2023-08-16',
      }))
    }
  }, [userOptions, methodRemoveRequest])

  useEffect(()=>{
    getpaymentMethodList()
  }, [userOptions, methodRemoveRequest, stripe, defaultPaymentTo])

  const getpaymentMethodList = async () => {
    if(userOptions?.stripeId && stripe){
      const paymentMethods = await stripe?.paymentMethods.list({
        customer: userOptions.stripeId,
      });

      const sCustomer = await stripe.customers.retrieve(userOptions.stripeId)
      setStripeCustomer(sCustomer)

      if(paymentMethods){
        setPaymentMethodList(paymentMethods?.data as PaymentMethod[])
      }

    }
  }

  const setDefaultPayment = async (id: string) => {
    if(stripe){
      try {
        await stripe.customers.update(
          userOptions.stripeId,
          {
            invoice_settings: {
              default_payment_method: id,
            },
          }
        ).then((data: any)=>{
          if(data){
            setDefaultPaymentTo(data)
            toast({
              title: 'Default Payment Changed.',
              status: 'success',
              duration: 9000,
              isClosable: true,
            })
          }
        });
      } catch (error: any) {
        console.log(error.message)
      }
    }
  }

  const deAttachedPaymentMethod = async (id: string) =>{
    if(stripe){
      const paymentMethod = await stripe.paymentMethods.detach(
        id
      );
      setMethodRemoveRequest(paymentMethod)
    }
  }

  return (
    <Box pl={{base: 0, md: 6}}>
      <Heading size={'sm'}>
        Active Payments
      </Heading>
      {paymentMethodList ? (
        <Box mt={4}>
          {paymentMethodList?.map((method: PaymentMethod)=>{
              return(
                <Card key={method.id} mb={3} style={{
                  backgroundColor: stripeCustomer.invoice_settings.default_payment_method == method.id ? '#A1FE01' : 'white'
                }}>
                  <CardBody>
                    <Flex alignItems={'center'} justifyContent={'space-between'}>
                      <Box>
                        <Flex alignItems={'center'}>
                          <Box mr={4}>
                            <BsCreditCard2Back />
                          </Box>
                          <Text fontWeight={'bold'} textTransform={'uppercase'}>{method.card?.brand}</Text> /
                          <Text ml={3} fontFamily={'monospace'}>xxxx {method.card?.last4}</Text>
                        </Flex>
                      </Box>
                      <Button size={'sm'} variant={'outline'} onClick={()=>{deAttachedPaymentMethod(method.id)}}>
                        <MdCreditCardOff />
                      </Button>
                      {stripeCustomer.invoice_settings.default_payment_method == method.id?(
                        <></>
                      ): (
                        <Button size={'sm'} variant={'outline'} onClick={()=>{setDefaultPayment(method.id)}}>
                          Make Default
                        </Button>
                      )}
                    </Flex>
                  </CardBody>
                </Card>
              )
            })}
        </Box>
      ): (
        <>No payment Method Attached to your account.</>
      )}
    </Box>
  )
}


export default PaymentMethods;
