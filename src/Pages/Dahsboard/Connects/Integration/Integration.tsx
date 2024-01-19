import { Button, Flex, FormControl, FormHelperText, Input, Modal, ModalBody, ModalContent, ModalOverlay, Spinner, useDisclosure, Image } from '@chakra-ui/react';
import React, { FC } from 'react';
import { Form } from 'react-router-dom';


interface IntegrationProps {
  name: string;
  svgIcon?: string;
  handler?: () => void;
}

const Integration: FC<IntegrationProps> = (props) => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  return (
    <>
      <Button size={'md'} m={2} justifyContent={'flex-start'} onClick={()=>{
        onOpen()
      }} variant='outline' background={'white'} boxShadow={'lg'} className='addInstance'>
        <Flex textAlign={'left'}>
          <Image src={props.svgIcon} width={'20px'} height={'20px'} mr={3} />
          {props.name}
        </Flex>
      </Button>
      <Modal isOpen={isOpen} onClose={onClose} size={'lg'}>
          <ModalOverlay  bg='blackAlpha.300' backdropFilter='blur(10px)' />
          <ModalContent mx={5}  className='addInstanceInput'>
            <ModalBody p={0}>
              <Button onClick={props.handler}>
                Connect
              </Button>
            </ModalBody>
          </ModalContent>
        </Modal>
    </>
  );
}

export default Integration;
