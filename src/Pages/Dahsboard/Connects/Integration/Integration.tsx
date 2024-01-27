import {
  Button,
  Flex,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  useDisclosure,
  Image,
} from '@chakra-ui/react';
import { FC } from 'react';

interface IntegrationProps {
  name: string;
  svgIcon?: string;
  handler?: () => void;
}

const Integration: FC<IntegrationProps> = ({ name, svgIcon, handler }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  return (
    <>
      <Button
        size="md"
        m={2}
        justifyContent="flex-start"
        onClick={() => {
          onOpen();
        }}
        variant="outline"
        background="white"
        boxShadow="lg"
        className="addInstance"
      >
        <Flex textAlign="left">
          <Image src={svgIcon} width="20px" height="20px" mr={3} />
          {name}
        </Flex>
      </Button>
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(10px)" />
        <ModalContent mx={5} className="addInstanceInput">
          <ModalBody p={0}>
            <Button onClick={handler}>Connect</Button>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default Integration;
