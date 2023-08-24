import { FC } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import { Box, Card, CardBody, Grid, GridItem, SimpleGrid, Image, Heading, Divider } from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Link } from 'react-router-dom';

interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   return (
      <div>
         <Header title="Dashboard | Telow" />
         <Grid templateColumns='repeat(6, 1fr)' gap={15} paddingTop={'5px'}>
            <GridItem colSpan={{base: 6, md: 6}} as={'main'} 
               p={'40px'}>
               <Box mb={3} textAlign={'end'}>
                  <AddInstance />
               </Box>
               <Heading m={0}>
                  Sites
               </Heading>
               <Divider borderColor={'blackAlpha.500'} my={5} />
               <Grid templateColumns='repeat(12, 1fr)' gap={10}>
                  <GridItem colSpan={3}>
                     <Link to={`/instance/${'123'}`}>
                        <Card>
                           <Image
                              objectFit='cover'
                              src='https://cdn.dribbble.com/userupload/4060585/file/original-50196bd74b183260e276052e0204e14f.png?resize=1504x1128'
                              alt='Chakra UI'
                           />
                           <CardBody>
                              Example.com 
                           </CardBody>
                        </Card>
                     </Link>
                  </GridItem>
                  <GridItem colSpan={3}>
                     <Link to={`/instance/${'123'}`}>
                        <Card>
                           <Image
                              objectFit='cover'
                              src='https://cdn.dribbble.com/userupload/2669608/file/original-a7c98dca8e2f1b21f7a7730119dc792a.png?resize=1504x1128'
                              alt='Chakra UI'
                           />
                           <CardBody>
                              Example.com 
                           </CardBody>
                        </Card>
                     </Link>
                  </GridItem>
                  <GridItem colSpan={3}>
                     <Link to={`/instance/${'123'}`}>
                        <Card>
                           <Image
                              objectFit='cover'
                              src='https://cdn.dribbble.com/userupload/2795749/file/original-c5249aed214124e9f76fa5dd64d064c6.png?resize=1504x1128'
                              alt='Chakra UI'
                           />
                           <CardBody>
                              Example.com 
                           </CardBody>
                        </Card>
                     </Link>
                  </GridItem>
               </Grid>
            </GridItem>
         </Grid>
      </div>
   )
};

export default Dahsboard;


