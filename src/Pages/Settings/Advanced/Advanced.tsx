import { AuthorizerResetPassword } from '@authorizerdev/authorizer-react';
import { Grid, Box, GridItem, Avatar, FormControl, FormLabel, Input, FormErrorMessage, Button, Heading, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, ModalBody, FormHelperText } from '@chakra-ui/react';
import { Formik, Field } from 'formik';
import React, { FC } from 'react';
import { Form, Link } from 'react-router-dom';


interface AdvancedProps {}

const Advanced: FC<AdvancedProps> = () => {

  return (
    <Grid templateColumns='repeat(12, 1fr)' mt={5} gap={5} px={5}>
      <GridItem colSpan={{base: 12, md: 6}}>
        <Box >
          <Formik
            initialValues={{ 
              openAIKey: '',
            }}
            onSubmit={(values, actions) => {
              setTimeout(() => {

                actions.setSubmitting(false)
              }, 1000)
            }}
          >
            {(props) => (
              <Form>
                <Grid templateColumns='repeat(12, 1fr)' gap={5}>
                  <GridItem colSpan={{base: 12}}>
                    <Field name='openAI'>
                      {({ field, form }: FieldProps) => (
                        <>
                        <FormControl>
                          <FormLabel>Open AI Key</FormLabel>
                          <FormHelperText>To get help from Telow AI prompts, you must enter your OpenAI key. <Link target='_blank' style={{color: '#6e94ab'}} to="https://help.openai.com/en/articles/4936850-where-do-i-find-my-secret-api-key">How to find my key?</Link></FormHelperText>
                          <Input mt={3} border={'2px solid #d2e0f1'} {...field} variant='filled' size={'lg'} placeholder='sk-xxxxxxxxxxxxx'/>
                          <FormErrorMessage>{form.errors.firstName}</FormErrorMessage>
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