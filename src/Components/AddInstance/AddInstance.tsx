import { AddIcon } from '@chakra-ui/icons';
import { Button, Text, ButtonGroup, FormControl, FormHelperText, IconButton, Input, Modal, ModalBody, ModalContent, ModalOverlay, useDisclosure } from '@chakra-ui/react';
import React, { FC } from 'react';
import { Form } from 'react-router-dom';


interface AddInstanceProps {}

const AddInstance: FC<AddInstanceProps> = () => {
  
  const { isOpen, onOpen, onClose } = useDisclosure()

  return (
    <>
    <ButtonGroup size='sm' isAttached variant='outline' onClick={onOpen}>
        <Button>Add Site</Button>
        <IconButton aria-label='Add to friends' icon={<AddIcon />} />
    </ButtonGroup>
    <Modal isOpen={isOpen} onClose={onClose} size={'lg'}>
        <ModalOverlay />
        <ModalContent>
          <ModalBody p={0}>
            <Form>
              <FormControl>
                <Input type='url' placeholder='https://example.com' height={50} />
                <FormHelperText position={'fixed'} color={'white'}>Press <Text as='b'>enter</Text> once you're done. or <Text as='b'>esc</Text> to dismiss.</FormHelperText>
              </FormControl>
            </Form>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  )
}

export default AddInstance;
