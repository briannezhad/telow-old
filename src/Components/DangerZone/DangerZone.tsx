import React, { FC } from 'react';
import { Alert, AlertIcon, AlertTitle, Button, Flex, useToast } from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { Delete_Instance, GET_Instances } from '../../API/GraphQL/Instances.ql';
import { useAuthorizer } from '@authorizerdev/authorizer-react';

interface DangerZoneProps {}

const DangerZone: FC<DangerZoneProps> = () => {
  const {id} = useParams()
  const [deleteInstance, {loading}]  = useMutation(Delete_Instance)
  const toast = useToast()
  const route = useNavigate();
  
  const onDeleteInstance = () => {
    deleteInstance({variables: {id: id}, onCompleted(data, clientOptions) {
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
