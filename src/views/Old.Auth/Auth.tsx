import React, { FC } from 'react';
import { Authorizer } from '@authorizerdev/authorizer-react';
import {
  Box,
  Card,
  CardBody,
  Divider,
  Flex,
  Text,
  Grid,
  GridItem,
  Heading,
  Image,
  List,
  ListItem,
} from '@chakra-ui/react';
import './Auth.scss';
import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';
import Logo from '@assets/images/telow-logo.svg';
import MenuSidebar from '../../components/shared/SideMenu/SideMenu';

interface AuthProps {}

const Auth: FC<AuthProps> = () => {
  document.title = 'Login | Telow';
  return (
    <Box
      fontWeight={500}
      className="gardient_background_features"
      height="100%"
      minHeight="100vh"
    >
      <Grid templateColumns="repeat(13, 1fr)" gap={5}>
        <GridItem
          colSpan={{ base: 13, md: 1 }}
          as="aside"
          justifyContent="space-between"
          borderBottom={{ base: '1px solid #ccc', md: 'none' }}
          py={{ base: '15px', md: '45px' }}
          alignItems={{ base: 'left' }}
          px={{ base: '30px', md: '0px' }}
          zIndex={2}
        >
          <MenuSidebar
            divider
            menuItems={[
              {
                name: 'Home',
                icon: FiHome,
                route: 'https://telow.com',
                handler: () => {},
                external: true,
              },
            ]}
            bottomIcons={[]}
          />
        </GridItem>
        <GridItem colSpan={13} alignContent="center" p="25px">
          <Box
            m="auto"
            position="relative"
            zIndex={2}
            maxWidth="500px"
            border="1px solid #000"
            bg="white"
            borderRadius={12}
            boxShadow="0 25px 50px -12px rgba(0, 0, 0, .25) !important"
          >
            <Flex p={10} justifyContent="center">
              <Link to="https://telow.com">
                <Image maxWidth="150px" src={Logo} />
              </Link>
            </Flex>
            <Card shadow="none" borderRadius="20px" p={5}>
              <CardBody>
                <Heading size="lg">Login Now</Heading>
                <Text mt={2} color="#7c7c7c">
                  Use providers below to login and create account.
                </Text>

                <Divider mt={5} mb={5} />
                <Authorizer />
              </CardBody>
            </Card>
          </Box>
        </GridItem>
      </Grid>
      <Box position="relative" textAlign="center" p="25px" pt={{ md: 100 }}>
        <List display="flex" justifyContent="center" gap={4}>
          <ListItem fontWeight={600}>
            <Link to="https://telow.com/terms-conditions/" target="_blank">
              Term & Conditions
            </Link>
          </ListItem>
          <ListItem fontWeight={600}>
            <Link to="https://telow.com/privacy-policy/" target="_blank">
              Privacy
            </Link>
          </ListItem>
        </List>
      </Box>
    </Box>
  );
};

export default Auth;
