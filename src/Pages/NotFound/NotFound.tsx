import { Box, Grid, GridItem } from '@chakra-ui/react';
import React, { FC } from 'react';
import Header from '../../Shared/Header/Header';
import Light404 from '../../assets/lotties/light_404.json'
import Lottie from 'lottie-react';


interface NotFoundProps {}

const NotFound: FC<NotFoundProps> = () => {
  return (
    <Box>
        <Header title="Not Found | Telow" />
        <Grid templateColumns='repeat(12, 1fr)' gap={5} style={{backgroundColor: '#f7f7f7'}} height={'100vh'} p={'25px'}>
          <GridItem colSpan={{base: 12}} width={'60%'} margin={'auto'}> 
            <Lottie
              style={{
                width: '100%',
                zIndex: -1,
                overflow: "hidden",
                display: 'inline-block',
              }}
            animationData={Light404} loop={true} />
          </GridItem>
        </Grid>
    </Box>
  )
}

export default NotFound;
