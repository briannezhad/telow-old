import { FC } from 'react';
import './Dahsboard.scss'
import Header from '../../Shared/Header/Header';
import { Grid, GridItem, Heading, Divider, Flex} from '@chakra-ui/react';
import AddInstance from '../../Components/AddInstance/AddInstance';
import { Link } from 'react-router-dom';
import { useGetInstances } from '../../API/Hooks/Instances';
import { Instances } from '../../API/Model/Instances.model';
import InstanceCards from '../../Components/InstanceCards/InstanceCards';
import CopyAccountID from '../../Components/CopyAccountID/CopyAccountID';
import {useActiveInstanceStore}from '../../States/instancesStore';


interface DahsboardProps {}

const Dahsboard: FC<DahsboardProps> = () => {
   const instances: Instances[] | undefined = useGetInstances();
   const addActiveInstance = useActiveInstanceStore((state) => state.addInstance)

   return (
      <div>
         <Header title="Dashboard | Telow" />
         <Flex gap={15} p={'15px'} justifyContent={'space-between'}>
            <Heading m={0} size={'lg'}>
               Instances
            </Heading>
            <Flex mb={3} textAlign={'end'} >
               <CopyAccountID />
               <AddInstance />
            </Flex>
         </Flex>
         <Divider borderColor={'blackAlpha.200'} />
         <Grid templateColumns='repeat(12, 1fr)' gap={5} p={'15px'}>
            {instances &&  instances.map((instance: Instances)=>{
               return (
                  <GridItem key={instance.id} colSpan={{base: 12, md: 6, lg: 4, xl: 3}}>
                     <Link to={`/instance/${instance.id}/bugs`} onClick={()=>addActiveInstance(instance)}>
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


