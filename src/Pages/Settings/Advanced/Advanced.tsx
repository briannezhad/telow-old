import { AuthorizerResetPassword, useAuthorizer } from '@authorizerdev/authorizer-react';
import { Grid, Box, GridItem, Avatar, FormControl, FormLabel, Input, FormErrorMessage, Button, Heading, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, ModalBody, FormHelperText, useToast } from '@chakra-ui/react';
import { Field, Form, Formik } from 'formik';
import React, { FC, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserOptions } from '../../../API/Model/UserOptions.model';
import { useGetUserOptions } from '../../../API/Hooks/UserOptions';
import { useMutation } from '@apollo/client';
import { GET_User_Options, UPDATE_User_Options_OpenAI} from '../../../API/GraphQL/UserOptions.ql';
import { update } from 'lodash';


interface AdvancedProps {}

const Advanced: FC<AdvancedProps> = () => {
  const userOptions: UserOptions | undefined = useGetUserOptions();
  const [openAIKey, setOpenAIKey] = useState<string>('OpenAI Key')
  const [updateUserOptions]  = useMutation(UPDATE_User_Options_OpenAI)
  const { user } = useAuthorizer()
  const toast = useToast()

  useEffect(()=>{
    if(userOptions?.openAI){
      setOpenAIKey(userOptions.openAI)
    }
  }, [userOptions?.openAI])

  return (
    <Grid templateColumns='repeat(12, 1fr)' mt={5} gap={5} px={5}>
      <GridItem colSpan={{base: 12, md: 6}}>
        <Box >
          <Formik
            enableReinitialize={true}
            initialValues={{ 
              openAIKey: openAIKey,
            }}
            onSubmit={(values, actions) => {
              setTimeout(() => {
                updateUserOptions({variables: {
                    openAIKey: values.openAIKey,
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