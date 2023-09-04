import { Flex, Input, Button, Editable, EditablePreview, EditableInput, useClipboard, ButtonGroup, IconButton } from '@chakra-ui/react';
import React, { FC, useEffect } from 'react';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { IoClipboard, IoClipboardOutline } from 'react-icons/io5';
import { AddIcon } from '@chakra-ui/icons';

interface CopyAccountIDProps {}

const CopyAccountID: FC<CopyAccountIDProps> = () => {
  const { onCopy, value, setValue, hasCopied } = useClipboard("");
  const {user} = useAuthorizer()
  useEffect(()=>{
    if(user){
      setValue(user!.id)
    }
  })
  return (
    <>
    <Flex mb={2}>
      <ButtonGroup size='sm' isAttached variant='outline' onClick={onCopy}>
          <Button fontSize={13} fontWeight={'400'} fontFamily={'monospace'}>{value}</Button>
          <IconButton aria-label='Add to friends' icon={hasCopied ? <IoClipboard /> : <IoClipboardOutline />} />
      </ButtonGroup>
    </Flex>
    </>
  )
};

export default CopyAccountID;
