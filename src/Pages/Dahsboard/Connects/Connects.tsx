import { Box, Grid, GridItem, Heading, Text } from '@chakra-ui/react';
import React, { FC } from 'react';
import Integration from './Integration/Integration';
import { Integrations } from './Integrations';

interface ConnectsProps {}

const Connects: FC<ConnectsProps> = () => {
  return (
    <Grid templateColumns='repeat(24, 1fr)' px={3}>
      <GridItem colSpan={24} py={3}>
        <Heading size='lg'>Connects</Heading>
        <Text color={'#AFAFAF'} fontSize={'md'}>Leverage connects for insights on project logic with Telow, enabling smarter decisions.</Text>
        <Box mt={5}>
          {
            Integrations().map((integration: any) => {
              return (
                <Integration key={integration.name} name={integration.name} svgIcon={integration.svgIcon} handler={integration.handler} />
              )
            })
          }
        </Box>
      </GridItem>
    </Grid>
  );
}

export default Connects;
