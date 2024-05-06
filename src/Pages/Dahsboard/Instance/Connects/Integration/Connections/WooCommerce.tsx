import React, { FC } from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormHelperText,
  FormLabel,
  Grid,
  GridItem,
  Image,
  Input,
  useToast,
  Alert,
  AlertIcon,
} from '@chakra-ui/react';
import * as Yup from 'yup';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
// eslint-disable-next-line import/no-extraneous-dependencies
import axios from 'axios';
import WooCommerceIcon from '@assets/thirdparty/WooCommerce.svg';
import { Field, Form, Formik } from 'formik';
import useActiveInstanceStore from '../../../../../../States/instancesStore';
import {
  useGetWooCommerceConnect,
  useCreateWooCommerceConnect,
  useUpdateWooCommerceConnect,
} from '../../../../../../API/Hooks/Connects/WooCommerceHook';
import { WooCommerceConnect } from '../../../../../../API/Model/Connects/WooCommerceModel';

const WooCommerce: FC = () => {
  const activeInstance = useActiveInstanceStore((state) => state.instance);
  const getWooCommerceConnect = useGetWooCommerceConnect(activeInstance!.id);
  const createWooCommerceConnect = useCreateWooCommerceConnect();
  const updateWooCommerceConnect = useUpdateWooCommerceConnect();
  const toast = useToast();
  const { user } = useAuthorizer();

  const WooCommerceSchema = Yup.object().shape({
    shopUrl: Yup.string().url('Must be valid URL').required('Required'),
    consumerKey: Yup.string().required('Required'),
    consumerSecret: Yup.string().required('Required'),
  });

  return (
    <>
      <Alert status="info" pb={0}>
        <AlertIcon />
        To validate your WooCommerce store:
      </Alert>
      <Alert status="info" mb={3} pt={0}>
        <Box pl={10} fontSize={13} width="100%">
          • Ensure you have at least one product listed.
          <br />• API Key must have Read/Write permissions.
        </Box>
      </Alert>
      <Box display="flex" flexDirection={{ base: 'column', md: 'row' }}>
        <Formik
          validationSchema={WooCommerceSchema}
          enableReinitialize
          initialValues={{
            shopUrl: getWooCommerceConnect?.shop_url || '',
            consumerKey: getWooCommerceConnect?.consumer_key || '',
            consumerSecret: getWooCommerceConnect?.consumer_secret || '',
          }}
          onSubmit={(values, actions) => {
            setTimeout(async () => {
              const url = `${values.shopUrl}/wp-json/wc/v3/products?consumer_key=${values.consumerKey}&consumer_secret=${values.consumerSecret}`;
              axios
                .post(url)
                .then(async () => {
                  try {
                    if (getWooCommerceConnect) {
                      await (
                        await updateWooCommerceConnect
                      )(
                        activeInstance!.id,
                        values.shopUrl,
                        values.consumerKey,
                        values.consumerSecret
                      ).then((updated: WooCommerceConnect) => {
                        toast({
                          title: 'Success',
                          description: `Successfully updated WooCommerce for ${updated.shop_url}`,
                          status: 'success',
                          duration: 9000,
                          isClosable: true,
                        });
                        actions.setSubmitting(false);
                      });
                      actions.setSubmitting(false);
                    } else {
                      await createWooCommerceConnect(
                        user!.id,
                        activeInstance!.id,
                        values.shopUrl,
                        values.consumerKey,
                        values.consumerSecret
                      ).then(() => {
                        toast({
                          title: 'Success',
                          description: 'Successfully authenticated WooCommerce',
                          status: 'success',
                          duration: 9000,
                          isClosable: true,
                        });
                        actions.setSubmitting(false);
                      });
                    }
                  } catch (error) {
                    console.log(error);
                    toast({
                      title: 'Error',
                      description: 'Failed to authenticate WooCommerce',
                      status: 'error',
                      duration: 9000,
                      isClosable: true,
                    });
                    actions.setSubmitting(false);
                  }
                })
                .catch((error) => {
                  actions.setSubmitting(false);
                  if (error.response) {
                    toast({
                      title: 'Error',
                      description: `${error.response.data.data.status}: ${error.response.data.message}`,
                      status: 'error',
                      duration: 9000,
                      isClosable: true,
                    });
                  } else {
                    toast({
                      title: 'Error',
                      description:
                        'Failed to authenticate WooCommerce. Check your shop URL and credentials and try again.',
                      status: 'error',
                      duration: 9000,
                      isClosable: true,
                    });
                  }
                });
            }, 1000);
          }}
        >
          {({ isSubmitting }) => (
            <Form style={{ width: '100%' }}>
              <Grid templateColumns="repeat(12, 1fr)" gap={5}>
                <GridItem colSpan={{ base: 12 }}>
                  <Field name="shopUrl">
                    {({ field, form }: FieldProps) => (
                      <FormControl>
                        <FormLabel>Shop URL</FormLabel>
                        <Input
                          fontSize={15}
                          border="2px solid #d2e0f1"
                          // eslint-disable-next-line react/jsx-props-no-spreading
                          {...field}
                          variant="filled"
                          size="lg"
                        />
                        <FormHelperText color="red.800">
                          {form.errors.shopUrl}
                        </FormHelperText>
                      </FormControl>
                    )}
                  </Field>
                </GridItem>
                <GridItem colSpan={{ base: 12 }}>
                  <Field name="consumerKey">
                    {({ field, form }: FieldProps) => (
                      <FormControl>
                        <FormLabel>Consumer Key</FormLabel>
                        <Input
                          textTransform="uppercase"
                          fontSize={13}
                          border="2px solid #d2e0f1"
                          // eslint-disable-next-line react/jsx-props-no-spreading
                          {...field}
                          variant="filled"
                          size="lg"
                        />
                        <FormHelperText color="red.800">
                          {form.errors.consumerKey}
                        </FormHelperText>
                      </FormControl>
                    )}
                  </Field>
                </GridItem>
                <GridItem colSpan={{ base: 12 }}>
                  <Field name="consumerSecret">
                    {({ field, form }: FieldProps) => (
                      <FormControl>
                        <FormLabel>Consumer Secret</FormLabel>
                        <Input
                          textTransform="uppercase"
                          fontSize={13}
                          border="2px solid #d2e0f1"
                          // eslint-disable-next-line react/jsx-props-no-spreading
                          {...field}
                          variant="filled"
                          size="lg"
                        />
                        <FormHelperText color="red.800">
                          {form.errors.consumerSecret}
                        </FormHelperText>
                      </FormControl>
                    )}
                  </Field>
                </GridItem>
              </Grid>
              {getWooCommerceConnect ? (
                <Button
                  isLoading={isSubmitting}
                  mt={3}
                  type="submit"
                  color="white"
                  background="black"
                >
                  <Flex textAlign="left">
                    <Image
                      src={WooCommerceIcon}
                      width="20px"
                      height="20px"
                      mr={3}
                    />
                    You are Connected. | Update
                  </Flex>
                </Button>
              ) : (
                <Button isLoading={isSubmitting} mt={3} type="submit">
                  <Flex textAlign="left">
                    <Image
                      src={WooCommerceIcon}
                      width="20px"
                      height="20px"
                      mr={3}
                    />
                    Authenticate WooCommerce
                  </Flex>
                </Button>
              )}
            </Form>
          )}
        </Formik>
      </Box>
    </>
  );
};

export default WooCommerce;

interface FieldProps {
  field: {
    name: string;
    value: string;
    onChange: (event: React.ChangeEvent<unknown>) => void;
    onBlur: (event: React.FocusEvent<unknown>) => void;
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
