import React, { FC, useEffect, useState } from 'react';
import { Alert, AlertIcon, AlertTitle, Button, Flex, useToast } from '@chakra-ui/react';
import { useNavigate} from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { Delete_Instance, GET_Instances } from '../../API/GraphQL/Instances.ql';
import { useActiveInstanceStore } from '../../States/instancesStore';
import Stripe from 'stripe';

interface DangerZoneProps {}

const DangerZone: FC<DangerZoneProps> = () => {
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const [stripe, setStripe] = useState<Stripe>() 
  const [deleteInstance]  = useMutation(Delete_Instance)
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
          deleteInstance({variables: {id: activeInstance.id}, onCompleted(data, clientOptions) {
              if(data) {
                toast({
                  title: 'Instance Removed',
                  description: "You have successfully removed your instance.",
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
    <Alert
      status='error'
      variant='left-accent'
      flexDirection='row'
      justifyContent={'space-between'}
    >
      <Flex alignItems={'center'}>
        <AlertIcon  mr={0} />
        <AlertTitle marginLeft={3} fontSize='lg' >
          Danger Zone
        </AlertTitle>  
      </Flex>
      <Button onClick={onDeleteInstance} colorScheme='red' size='sm'>Delete Instance</Button>
    </Alert>
  )
}

export default DangerZone;
