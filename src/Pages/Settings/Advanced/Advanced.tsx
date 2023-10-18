import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { Grid, Box, GridItem, FormControl, FormLabel, Input, FormErrorMessage, Button, FormHelperText, useToast, Heading, useDisclosure, Modal, ModalBody, ModalContent, ModalOverlay, Spinner, ModalFooter, ModalCloseButton, ModalHeader, Select,  } from '@chakra-ui/react';
import { Field, Form, Formik } from 'formik';
import React, { FC, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserOptions } from '../../../API/Model/UserOptions.model';
import { useGetUserOptions } from '../../../API/Hooks/UserOptions';
import { useMutation } from '@apollo/client';
import { GET_User_Options, UPDATE_User_Options_OpenAI} from '../../../API/GraphQL/UserOptions.ql';
import Stripe from 'stripe';

interface AdvancedProps {}

const Advanced: FC<AdvancedProps> = () => {
  const userOptions: UserOptions | undefined = useGetUserOptions();
  const [openAIKey, setOpenAIKey] = useState<string>('OpenAI Key')
  const [openAIVersion, setOpenVerison] = useState<string>()
  const [updateUserOptions]  = useMutation(UPDATE_User_Options_OpenAI)
  const [stripe, setStripe] = useState<Stripe>()
  const { user, authorizerRef } = useAuthorizer()
  const toast = useToast()
  const { isOpen, onOpen, onClose } = useDisclosure()

  useEffect(()=>{
    if(userOptions?.openAI){
      setOpenAIKey(userOptions.openAI)
    }
    if(userOptions?.openAI_version){
      setOpenVerison(userOptions.openAI_version)
    }
    if(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY && process.env.REACT_APP_STRIPE_SECRET_KEY){
      setStripe(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
          apiVersion: '2023-08-16',
      }))
    }
  }, [userOptions?.openAI])

  const onDeleteAccount = async () => {
    const checkStripeUser = await stripe?.customers.list({email: user?.email})
    if(checkStripeUser?.data){
      const deleteStripe = await stripe?.customers.del(checkStripeUser.data[0].id)
      if(deleteStripe){
        onClose()
        toast({
          title: 'Account Deleted.',
          status: 'success',
          duration: 9000,
          isClosable: true,
        })
      }
    }
  }

  return (
    <Grid templateColumns='repeat(12, 1fr)' mt={5} gap={5} px={5}>
      <GridItem colSpan={{base: 12, md: 6}}>
        <Box >
          <Formik
            enableReinitialize={true}
            initialValues={{ 
              openAIKey: openAIKey,
              openAIVersion: openAIVersion
            }}
            onSubmit={(values, actions) => {
              setTimeout(() => {
                updateUserOptions({variables: {
                    openAIKey: values.openAIKey,
                    openAIVersion: values.openAIVersion,
                    user_id: user?.id
                }, onCompleted(data: any) {
                    if(data) {
                      toast({
                        title: 'Advanced Options Saved.',
                        status: 'success',
                        duration: 9000,
                        isClosable: true,
                      })
                    }
                }, onError(error: any) {
                  console.error(error)
                }, refetchQueries: [
                    { query: GET_User_Options}
                ]})
                actions.setSubmitting(false)
              }, 1000)
            }}
          >
            {(props) => (
              <Form>
                <Grid templateColumns='repeat(12, 1fr)' gap={5}>
                  <GridItem colSpan={{base: 12}}>
                    <Field name='openAIKey'>
                      {({ field, form }: FieldProps) => (
                        <>
                        <FormControl>
                          <FormLabel>Open AI Key</FormLabel>
                          <FormHelperText>To get help from Telow AI prompts, you must enter your OpenAI key. <Link target='_blank' style={{color: '#6e94ab'}} to="https://help.openai.com/en/articles/4936850-where-do-i-find-my-secret-api-key">How to find my key?</Link></FormHelperText>
                          <Input fontFamily={'monospace'} mt={3} border={'2px solid #d2e0f1'} {...field} variant='filled' size={'lg'} placeholder='sk-xxxxxxxxxxxxx'/>
                          <FormErrorMessage>{form.errors.openAiKey}</FormErrorMessage>
                        </FormControl>
                        </>
                      )}
                    </Field>
                    <Field name='OpenAIVerison'>
                      {({ field, form }: FieldProps) => (
                        <>
                        <FormControl mt={6}>
                          <FormLabel>AI Version</FormLabel>
                          <Select 
                            name="openAIVersion"
                            size='lg' 
                            defaultValue={openAIVersion ? openAIVersion : 'gpt-3.5-turbo'}
                            onChange={(data)=>{
                              setOpenVerison(data.target.value)
                              field.onChange(data)
                            }}
                            value={openAIVersion ? openAIVersion : 'gpt-3.5-turbo'}
                            >
                            <option value='gpt-3.5-turbo'>GPT-3.5 Turbo</option>
                            <option value='gpt-4'>GPT-4</option>
                          </Select>
                          <FormErrorMessage>{form.errors.openAiKey}</FormErrorMessage>
                        </FormControl>
                        </>
                      )}
                    </Field>
                    
                  </GridItem>
                </Grid>

                <Button
                  mt={4}
                  backgroundColor={'#A1FE01'}
                  isLoading={props.isSubmitting}
                  type='submit'
                >
                  Save
                </Button>
              </Form>
            )}
          </Formik>
        </Box>    
        {/* <Box  mt={'8%'} backgroundColor={'red.100'} p={5} borderRadius={5} borderWidth={1} borderColor={'red.200'}>
          <Heading size={'sm'}>Billing & Instances Termination</Heading>
          <small>By deleting these features, you will lose billing account, all your instances data, including bugs and settings.</small>
          <br />
          <Button
            mt={5}
            backgroundColor={'#000'}
            color={'white'}
            size={'sm'}
            onClick={onOpen}
          >
            Delete Account
          </Button>
          <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />
            <ModalContent>
              <ModalHeader>Permanent Action</ModalHeader>
              <ModalCloseButton />
              <ModalBody>
                Are you sure about this action? You will not be able to access your account anymore.
              </ModalBody>
              <ModalFooter>
                <Button size={'sm'}  color={'black'} mr={3} onClick={onClose}>
                  Cancel
                </Button>
                <Button onClick={onDeleteAccount} size={'sm'} backgroundColor={'red'} color={'white'}>Delete Account</Button>
              </ModalFooter>
            </ModalContent>
          </Modal>
        </Box> */}
      </GridItem>
    </Grid>
  )
}

export default Advanced;

interface FieldProps {
  field: {
    name: string;
    value: any;
    onChange: (event: React.ChangeEvent<any>) => void;
    onBlur: (event: React.FocusEvent<any>) => void;
  };
  form: {
    touched: { [field: string]: boolean };
    errors: { [field: string]: string };
  };
  meta: {
    error?: string;
    touched?: boolean;
  };
}