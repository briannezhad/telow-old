import {
  HStack,
  Card,
  CardBody,
  CardFooter,
  SimpleGrid,
  Text,
  Image,
  Box,
  Input,
} from '@chakra-ui/react';
import numeral from 'numeral';
import React, { FC, SetStateAction, useMemo, useRef, useState } from 'react';
import { IoBugOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { useGesture } from 'react-use-gesture';
import { Instances } from '../../../API/Model/InstancesModel';
import GoogleAnalyticsIcon from '../../../Assets/thirdparty/google-analytics.svg';
import useActiveInstanceStore from '../../../States/instancesStore';
import './InstanceCard.scss';

interface InstanceCardProps {
  instances: Instances[];
}

const InstanceCard: FC<InstanceCardProps> = ({ instances }) => {
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const addActiveInstance = useActiveInstanceStore(
    (state) => state.addInstance
  );

  const handleCardClick = (instanceId: SetStateAction<string>) => {
    const selected = instances!.find((inst) => inst.id === instanceId);
    if (selected) {
      addActiveInstance(selected);
      navigate(`instance/${instanceId}/chat`);
    }
  };

  const scrollContainerRef = useRef(null);
  const bind = useGesture({
    onDrag: ({
      movement: [mx],
      down,
      memo = scrollContainerRef.current.scrollLeft,
    }) => {
      if (scrollContainerRef.current) {
        const newX = memo - mx;
        scrollContainerRef.current.scrollLeft = newX;
      }
      return memo; // Returning memo to keep track of the scroll position between drags
    },
  });

  const filteredInstances = useMemo(() => {
    if (!searchTerm) return instances;
    return instances.filter((instance: { domain: string }) =>
      instance.domain.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [instances, searchTerm]);

  return (
    <>
      <Box px={4}>
        <Input
          ref={searchInputRef}
          display="inline"
          placeholder="Search Instance"
          size="md"
          borderRadius="full"
          mb={3}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Box>
      <div
        {...bind()}
        ref={scrollContainerRef}
        style={{
          overflowX: 'auto',
          cursor: 'grab',
          display: 'flex',
          gap: '16px',
          padding: '16px',
          whiteSpace: 'nowrap',
        }}
        className="hide-scrollbar"
      >
        {filteredInstances!.map((instance) => (
          <Card
            border="1px solid #e3e3e3"
            minW="min-content"
            boxShadow="lg"
            key={instance.id}
            onClick={() => handleCardClick(instance.id)}
            cursor="pointer"
          >
            <CardBody>
              <Text fontWeight={700} fontSize={14}>
                {instance.domain}
              </Text>
              <Text
                alignItems="center"
                fontWeight={700}
                fontSize={14}
                display="flex"
                mt={1}
              >
                <IoBugOutline />
                <Box ml={1}>
                  {numeral(instance.bugs.length).format('0.00a')}
                </Box>
              </Text>
            </CardBody>
            <CardFooter pt={1}>
              <SimpleGrid>
                {instance.ga_connect && (
                  <Image
                    src={GoogleAnalyticsIcon}
                    width="15px"
                    height="15px"
                    mr={3}
                  />
                )}
              </SimpleGrid>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
};

export default InstanceCard;
