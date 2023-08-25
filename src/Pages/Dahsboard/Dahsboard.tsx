import { FC } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import { Box, Card, CardBody, Grid, GridItem, Image, Heading, Divider, Flex, Text } from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Link } from 'react-router-dom';
import { useGetInstances } from '../../API/Hooks/Instances';
import { Instances } from '../../API/Model/Instances.model';
import {BsHddNetwork} from 'react-icons/bs'

interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   const instances: Instances[] | undefined = useGetInstances();
   return (
      <div>
         <Header title="Dashboard | Telow" />
         <Grid templateColumns='repeat(6, 1fr)' gap={15} paddingTop={'5px'}>
            <GridItem colSpan={{base: 6, md: 6}} as={'main'} 
               p={'40px'}>
               <Box mb={3} textAlign={'end'}>
                  <AddInstance />
               </Box>
               <Heading m={0} size={'lg'}>
                  Sites
               </Heading>
               <Divider borderColor={'blackAlpha.200'} my={5} />
               <Grid templateColumns='repeat(12, 1fr)' gap={10}>
                  {instances &&  instances.map((instance: Instances)=>{
                     return (
                        <GridItem key={instance.id} colSpan={{base: 12, md: 6, lg: 4, xl: 3}}>
                           <Link to={`/instance/${instance.id}`}>
                              <Card borderTop={'4px solid'}>
                                 <CardBody>
                                    <Flex alignItems={'center'}>
                                       <BsHddNetwork />
                                       <Text marginLeft={3}>{instance.domain}</Text>
                                    </Flex>
                                 </CardBody>
                              </Card>
                           </Link>
                        </GridItem>
                     )
                  })}
               </Grid>
            </GridItem>
         </Grid>
      </div>
   )
};

export default Dahsboard;


