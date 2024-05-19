import { Card, CardBody, Text, Box, Input } from '@chakra-ui/react';
import React, { FC, SetStateAction, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGesture } from 'react-use-gesture';
import { useTour } from '@reactour/tour';
import { Instances } from '../../../API/Model/InstancesModel';
import useActiveInstanceStore from '../../../States/instancesStore';
import './InstanceCard.scss';

interface InstanceCardProps {
  instances: Instances[];
}

const InstanceCard: FC<InstanceCardProps> = ({ instances }) => {
  const navigate = useNavigate();
  const { setCurrentStep } = useTour();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const addActiveInstance = useActiveInstanceStore(
    (state) => state.addInstance
  );

  const handleCardClick = (instanceId: SetStateAction<string>) => {
    const selected = instances!.find((inst) => inst.id === instanceId);
    setCurrentStep(4);
    if (selected) {
      addActiveInstance(selected);
      navigate(`instance/${instanceId}/chat`);
    }
  };

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const bind = useGesture({
    onDrag: ({
      movement: [mx],
      memo = scrollContainerRef.current?.scrollLeft,
    }) => {
      if (scrollContainerRef.current) {
        const newX = memo - mx;
        scrollContainerRef.current.scrollLeft = newX;
      }
      return memo;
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
          bg="#FCFFFF"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Box>
      <div
        // eslint-disable-next-line react/jsx-props-no-spreading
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
        {filteredInstances.length > 0 ? (
          filteredInstances!.map((instance) => (
            <Card
              _hover={{
                background: '#f9f9f9',
              }}
              className="InstanceCards"
              background="#FCFFFF"
              minW="min-content"
              boxShadow="sm"
              key={instance.id}
              onClick={() => handleCardClick(instance.id)}
              cursor="pointer"
            >
              <CardBody>
                <Text fontWeight={700} fontSize={14}>
                  {instance.domain}
                </Text>
              </CardBody>
            </Card>
          ))
        ) : (
          <Text>No instances found</Text>
        )}
      </div>
    </>
  );
};

export default InstanceCard;
