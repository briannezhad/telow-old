import { FC, useEffect } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import { Box, Card, CardBody, Grid, GridItem, Image, Heading, Divider, Flex, Text, StatLabel, StatGroup, Stat, StatNumber, StatArrow, StatHelpText, AvatarGroup, Avatar } from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Link } from 'react-router-dom';
import { useGetInstances } from '../../API/Hooks/Instances';
import { Instances } from '../../API/Model/Instances.model';
import {BsHddNetwork} from 'react-icons/bs'
import InstanceCards from '../../Components/InstanceCards/InstanceCards';

interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   const instances: Instances[] | undefined = useGetInstances();
   
   return (
      <div>
         <Header title="Dashboard | Telow" />
         <Flex gap={15} p={'15px'} justifyContent={'space-between'}>
            <Heading m={0} size={'lg'}>
               Instances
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
                        <InstanceCards instance={instance} />
                     </Link>
                  </GridItem>
               )
            })}
         </Grid>
      </div>
   )
};

export default Dahsboard;


