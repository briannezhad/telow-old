import React, { FC, useEffect, useState } from 'react';
import { Field, FieldInputProps, Form, Formik, FormikProps, useFormik } from 'formik';
import { FormControl, useToast, FormLabel, Input, FormErrorMessage, Button, Box, GridItem, Grid, Heading, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, useDisclosure, Avatar, Center, AvatarBadge, InputGroup, InputLeftElement } from '@chakra-ui/react';
import { Authorizer, AuthorizerResetPassword, useAuthorizer } from '@authorizerdev/authorizer-react';
import './Profile.scss'
import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input'

interface ProfileProps {}

const Profile: FC<ProfileProps> = () => {
  const { user, loading, authorizerRef, token } = useAuthorizer()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [phoneValue, setPhoneValue] = useState(user?.phone_number)

  const toast = useToast()

  const validateName = (value: string) => {
    let error
    if (!value) {
      error = 'Name is required'
    }
    return error
  }

  const validateEmail = (value: string) =>{

  }

  const validatePhone = (value: string) =>{

  }

  return (
    <Grid templateColumns='repeat(12, 1fr)' mt={5} gap={5} px={5}>
      <GridItem colSpan={{base: 12, md: 6}}>
        <Box px={'25px'}>
          <Box mb={10}>
            <Avatar size='xl' name={`${user?.given_name} ${user?.family_name}`} src={user?.picture ? user.picture: ''}>
              {/* <AvatarBadge bottom={'10px'} right={'10px'} boxSize='0.7em' bg='white' boxShadow={'md'}>
                <BiMessageSquareEdit />
              </AvatarBadge> */}
            </Avatar>
          </Box>
          <Formik
            initialValues={{ 
              firstName: user?.given_name ,
              lastName: user?.family_name,
              email: user?.email,
              phone: user?.phone_number,
            }}
            onSubmit={(values, actions) => {
              setTimeout(() => {
                authorizerRef.updateProfile(
                  {
                    family_name: values?.lastName as string,
                    given_name: values.firstName as string,
                    phone_number: phoneValue as string,
                    email: values.email as string
                  },
                  {
                    Authorization: `Bearer ${token?.access_token}`,
                  }
                ).then((data)=>{
                  if(data) {
                    window.location.reload()
                    toast({
                      title: 'Account Updated',
                      status: 'success',
                      duration: 9000,
                      isClosable: true,
                    })
                  }
                })

                actions.setSubmitting(false)
              }, 1000)
            }}
          >
            {(props) => (
              <Form>
                <Grid templateColumns='repeat(12, 1fr)' gap={5}>
                  <GridItem colSpan={{base: 6}}>
                    <Field name='firstName' validate={validateName}>
                      {({ field, form }: FieldProps) => (
                        <>
                        <FormControl>
                          <FormLabel>First Name</FormLabel>
                          <Input border={'2px solid #d2e0f1'} {...field} variant='filled' size={'lg'} />
                          <FormErrorMessage>{form.errors.firstName}</FormErrorMessage>
                        </FormControl>
                        </>
                      )}
                    </Field>
                  </GridItem>
                  <GridItem colSpan={{base: 6}}>
                    <Field name='lastName' validate={validateName}>
                      {({ field, form }: FieldProps) => (
                        <>
                        <FormControl>
                          <FormLabel>Last Name</FormLabel>
                          <Input border={'2px solid #d2e0f1'} {...field} variant='filled' size={'lg'}  />
                          <FormErrorMessage>{form.errors.lastName}</FormErrorMessage>
                        </FormControl>
                        </>
                      )}
                    </Field>
                  </GridItem>
                  <GridItem colSpan={{base: 12}}>
                    <Field name='email' validate={validateEmail}>
                      {({ field, form }: FieldProps) => (
                        <>
                        <FormControl>
                          <FormLabel>Email</FormLabel>
                          <Input border={'2px solid #d2e0f1'} {...field} variant='filled' size={'lg'}  />
                          <FormErrorMessage>{form.errors.email}</FormErrorMessage>
                        </FormControl>
                        </>
                      )}
                    </Field>
                  </GridItem>
                  <GridItem colSpan={{base: 12}}>
                    <Field name='phone' validate={validatePhone}>
                      {({ field, form }: FieldProps) => (
                        <>
                        <FormControl>
                          <FormLabel>Phone</FormLabel>
                          <PhoneInput
                            className='phoneField'
                            style={{
                              border: '2px solid #d2e0f1',
                              borderRadius: '5px'
                            }}
                            {...field}
                            placeholder="Enter phone number"
                            onChange={(data: any)=>{
                              setPhoneValue(data)
                            }} />
                          <FormErrorMessage>{form.errors.phone}</FormErrorMessage>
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
      </GridItem>
      <GridItem colSpan={{base: 12, md: 6}}>
        <Box mt={10} backgroundColor={'#f7f7f7'} borderRadius={5} p={5}>
          <Heading size={'sm'}>
            Security
          </Heading>
          <Button size={'sm'} onClick={onOpen} mt={4} backgroundColor={'#000'} color={'white'}>Reset Password</Button>
          <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />
            <ModalContent>
              <ModalHeader>Reset Password</ModalHeader>
              <ModalCloseButton />
              <ModalBody mb={4}>
                <AuthorizerResetPassword onReset={(response) => {console.log(response)}} />
              </ModalBody>
            </ModalContent>
          </Modal>
        </Box>
      </GridItem>
    </Grid>

  )
}

export default Profile;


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