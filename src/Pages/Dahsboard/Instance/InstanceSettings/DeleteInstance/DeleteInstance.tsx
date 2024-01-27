import React, { FC, useEffect, useState } from 'react';
import { Alert, AlertIcon, AlertTitle, Box, Button, Flex, useToast, Text } from '@chakra-ui/react';
import { useNavigate} from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { Update_Instance_Status, GET_Instances } from '../../../../../API/GraphQL/InstancesGraphQL';
import { useActiveInstanceStore } from '../../../../../States/instancesStore';
import Stripe from 'stripe';

interface DeleteInstanceProps {}

const DeleteInstance: FC<DeleteInstanceProps> = () => {
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const [stripe, setStripe] = useState<Stripe>() 
  const [updateInstance]  = useMutation(Update_Instance_Status)
  const toast = useToast()
  const route = useNavigate();

  useEffect(()=>{
    if(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY && process.env.REACT_APP_STRIPE_SECRET_KEY){
      setStripe(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
          apiVersion: '2023-08-16',
      }))
    }
  }, [])
  
  const onDeleteInstance = async () => {
    if(stripe){
      await stripe.subscriptions.cancel(activeInstance.subscription_id, {
        prorate: true
      }).then((data: any)=>{
        if(data){
          updateInstance({variables: {
            id: activeInstance.id,
            status: 'inactive'
          }, onCompleted(data, clientOptions) {
              if(data) {
                toast({
                  title: 'Instance Removed',
                  description: "You have successfully cancel subscription to your instance.",
                  status: 'error',
                  duration: 9000,
                  isClosable: true,
                })
                route('/')
              }
          }, onError(error, clientOptions) {
            console.error(error)
          }, refetchQueries: [
              {
                query: GET_Instances,
              }
          ]})
        }
      })
    }
  }
  
  return (
    <>
      <Text as='b'>Delete Instance</Text>
      <Text color="gray.400">Once your instance is cancelled, it will not be available to view.</Text>
      <Box py="15px">
        <Button colorScheme='red' py="20px" onClick={onDeleteInstance}>Cancel Subscription</Button>
      </Box>
    </>
    // <Alert
    //   status='error'
    //   variant='left-accent'
    //   flexDirection='row'
    //   justifyContent={'space-between'}
    // >
    //   <Flex alignItems={'center'}>
    //     <AlertIcon  mr={0} />
    //     <AlertTitle marginLeft={3} fontSize='lg' >
    //       Danger Zone
    //     </AlertTitle>  
    //   </Flex>
    //   <Button onClick={onDeleteInstance} colorScheme='red' size='sm'>Cancel Subscription</Button>
    // </Alert>
  )
}

export default DeleteInstance;
