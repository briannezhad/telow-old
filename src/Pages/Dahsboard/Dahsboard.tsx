import { FC } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import { Box, Card, CardBody, Grid, GridItem, Image, Heading, Divider } from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Link } from 'react-router-dom';
import { useGetInstances } from '../../API/Hooks/Instances/Instances';
import { Instances } from '../../API/Model/Instances/Instances.model';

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
                        <GridItem key={instance.id} colSpan={3}>
                           <Link to={`/instance/${instance.id}`}>
                              <Card>
                                 <Image
                                    objectFit='cover'
                                    src='https://cdn.dribbble.com/userupload/4060585/file/original-50196bd74b183260e276052e0204e14f.png?resize=1504x1128'
                                    alt={instance.domain}
                                 />
                                 <CardBody>
                                    {instance.domain}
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


