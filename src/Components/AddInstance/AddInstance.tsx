import { AddIcon } from '@chakra-ui/icons';
import './AddInstance.scss'
import { 
  Button, 
  Text, 
  useToast, 
  ButtonGroup, 
  FormControl, 
  FormHelperText, 
  IconButton, 
  Input, Modal, 
  ModalBody, 
  ModalContent, 
  ModalOverlay, 
  useDisclosure, 
  Spinner
 } from '@chakra-ui/react';import React, { FC, useEffect, useState } from 'react';
import { Form } from 'react-router-dom';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { useMutation } from '@apollo/client';
import { Create_Instance, GET_Instances } from '../../API/GraphQL/Instances.ql';
import Stripe from 'stripe';
import { useGetUserOptions } from '../../API/Hooks/UserOptions';
import { UserOptions } from '../../API/Model/UserOptions.model';

interface AddInstanceProps {}

const AddInstance: FC<AddInstanceProps> = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [domain, setDomain] = useState<string>()
  const [domainScreenshot, setDomainScreenshot] = useState<string>('')
  const [createInstance, {loading}]  = useMutation(Create_Instance)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [stripe, setStripe] = useState<Stripe>() 
  const { user } = useAuthorizer()
  const toast = useToast()
  const userOptions: UserOptions = useGetUserOptions();


  useEffect(()=>{
    if(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY && process.env.REACT_APP_STRIPE_SECRET_KEY){
      setStripe(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
          apiVersion: '2023-08-16',
      }))
    }
  }, [userOptions])

  const createInstanceSubscription = async (stripeCustomer: string) => {
    if(stripe && domain){
       await stripe.subscriptions.create({
          customer: stripeCustomer,
          items: [
            {
              price: 'price_1NrffPIcYhff35iP64s5CpHT'},
          ],
          payment_settings: {
            save_default_payment_method: 'on_subscription',
            payment_method_types: ['card'],
          },
          proration_behavior: 'always_invoice',
          trial_period_days: 7,
          metadata: {
            domain: domain
          }
       }).then((data: any)=>{
          try {
            createInstance({variables: {
              domain: domain,
              domain_screenshot: domainScreenshot,
              user_id: user?.id,
              subscription_id: data.id
          }, async onCompleted(data) {
              if(data) {
                onClose()
                setDomain('')
                setDomainScreenshot('')
                setFormSubmitted(false)
                toast({
                  title: 'Site Added',
                  description: "You have successfully added your site.",
                  status: 'success',
                  duration: 9000,
                  isClosable: true,
                })
              }
          }, onError(error) {
            console.error(error)
          }, refetchQueries: [
              {
                query: GET_Instances,
              }
          ]})
          } catch (error: any) {
            onClose()
            setDomain('')
            setDomainScreenshot('')
            setFormSubmitted(false)
            toast({
              title: 'Failed to Add Instance.',
              description: error.message,
              status: 'error',
              duration: 9000,
              isClosable: true,
            })
          }
       }).catch((error: any)=>{
        onClose()
        setDomain('')
        setDomainScreenshot('')
        setFormSubmitted(false)
        if(error.code == "resource_missing"){
          toast({
            title: 'Add Default Payment Method.',
            description: 'You must add a default payment method.',
            status: 'error',
            duration: 9000,
            isClosable: true,
          })
        }
       });
    }else {
      return null;
    }
 }

  const onSubmit = async (e: any) => {
    setFormSubmitted(true)
    e.preventDefault();
    if(userOptions?.stripeId){
      createInstanceSubscription(userOptions.stripeId)
    }
  }

  return (
    <>
      <ButtonGroup size='sm' isAttached variant='outline' onClick={onOpen}>
          <Button>Add Site</Button>
          <IconButton aria-label='Add New Instance' icon={<AddIcon />} />
      </ButtonGroup>
      <Modal isOpen={isOpen} onClose={onClose} size={'lg'}>
          <ModalOverlay  bg='blackAlpha.300' backdropFilter='blur(10px) hue-rotate(90deg)' />
          {loading && (
            <Spinner />
          )}
          <ModalContent mx={5}>
            <ModalBody p={0}>
              <Form onSubmit={(e)=>(onSubmit(e))}>
                <FormControl>
                  <Input disabled={formSubmitted} type='url' placeholder='Enter your site URL' height={50} onChange={(event)=>(setDomain(event.target.value))} />
                  <FormHelperText position={'fixed'} color={'white'}><Text as='b'>Enter</Text> once you're done. or <Text as='b'>esc</Text> to dismiss. Please include "https" or "http".</FormHelperText>
                </FormControl>
              </Form>
            </ModalBody>
          </ModalContent>
        </Modal>
    </>
  )
}

export default AddInstance;
