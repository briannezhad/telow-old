import { FC } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import Sidebar from '../../Components/Sidebar/Sidebar';
import { Box, Card, CardBody, Grid, GridItem, SimpleGrid } from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Link } from 'react-router-dom';

interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   return (
      <div>
         <Header title="Dashboard | Telow" />
         <Grid templateColumns='repeat(6, 1fr)' gap={15}>
            <GridItem colSpan={{base: 6, md: 1}} as={'aside'} 
               bg={'#fff'} 
               minHeight={{md: '100vh'}} 
               borderRight={'1px solid #e8e8e8'}
               p={'30px'}>
               <Sidebar />
            </GridItem>
            <GridItem colSpan={{base: 6, md: 5}} as={'main'} 
               p={'40px'}>
               <Box mb={3} textAlign={'end'}>
                  <AddInstance />
               </Box>
               <SimpleGrid columns={4} columnGap={15} minChildWidth={'200px'} spacingY={15}>
                  <Link to={'/instance'}>
                     <Card>
                        <CardBody>
                           Example.com 
                        </CardBody>
                     </Card>
                  </Link>
               </SimpleGrid>
            </GridItem>
         </Grid>
      </div>
   )
};

export default Dahsboard;


