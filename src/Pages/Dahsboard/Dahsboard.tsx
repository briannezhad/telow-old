import { FC } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import { Box, Card, CardBody, Grid, GridItem, Image, Heading, Divider, Flex, Text, StatLabel, StatGroup, Stat, StatNumber, StatArrow, StatHelpText } from '@chakra-ui/react';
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
         <Flex gap={15} p={'15px'} justifyContent={'space-between'}>
            <Heading m={0} size={'lg'}>
               Sites
            </Heading>
            <Box mb={3} textAlign={'end'}>
               <AddInstance />
            </Box>
         </Flex>
         <Divider borderColor={'blackAlpha.200'} />
         <Grid templateColumns='repeat(12, 1fr)' gap={5} p={'15px'}>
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
                              <Divider py={2} />
                              <StatGroup>
                                 <Stat>
                                    <StatLabel>Bugs</StatLabel>
                                    <StatNumber>345,670</StatNumber>
                                    <StatHelpText>
                                       <StatArrow type='increase' />
                                       23.36%
                                    </StatHelpText>
                                 </Stat>
                              </StatGroup>
                           </CardBody>
                        </Card>
                     </Link>
                  </GridItem>
               )
            })}
         </Grid>
      </div>
   )
};

export default Dahsboard;


