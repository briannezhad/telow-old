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

interface AddInstanceProps {}

const AddInstance: FC<AddInstanceProps> = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [domain, setDomain] = useState<string>()
  const [domainScreenshot, setDomainScreenshot] = useState<string>('')
  const [createInstance, {loading}]  = useMutation(Create_Instance)
  const [formSubmitted, setFormSubmitted] = useState(false)

  const { user } = useAuthorizer()
  const toast = useToast()


  const onSubmit = (e: any) => {
    setFormSubmitted(true)
    e.preventDefault();


    // Enter it into Database
    createInstance({variables: {
        domain: domain,
        domain_screenshot: domainScreenshot,
        user_id: user?.id
    }, onCompleted(data, clientOptions) {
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
    }, onError(error, clientOptions) {
      console.error(error)
    }, refetchQueries: [
        {
          query: GET_Instances,
        }
    ]})
  }

  return (
    <>
      <ButtonGroup size='sm' isAttached variant='outline' onClick={onOpen}>
          <Button>Add Site</Button>
          <IconButton aria-label='Add to friends' icon={<AddIcon />} />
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
