import { Flex, Input, Button, Editable, EditablePreview, EditableInput, useClipboard, ButtonGroup, IconButton, useToast } from '@chakra-ui/react';
import React, { FC, useEffect } from 'react';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { IoClipboard, IoClipboardOutline } from 'react-icons/io5';

interface CopyAccountIDProps {}

const CopyAccountID: FC<CopyAccountIDProps> = () => {
  const { onCopy, value, setValue, hasCopied } = useClipboard("");
  const {user} = useAuthorizer()
  const toast = useToast()
  
  useEffect(()=>{
    if(user){
      setValue(user!.id)
    }
  })

  const accountIDCopied = () => {
    onCopy()
    toast({
      title: 'Account ID Copied.',
      status: 'success',
      duration: 9000,
      isClosable: true,
    })
  }
  
  return (
    <>
    <Flex mb={2}>
      <ButtonGroup size='sm' isAttached variant='outline' onClick={accountIDCopied}>
          <Button fontSize={13} fontWeight={'400'} fontFamily={'monospace'}>{value}</Button>
          <IconButton aria-label='Add to friends' icon={hasCopied ? <IoClipboard /> : <IoClipboardOutline />} />
      </ButtonGroup>
    </Flex>
    </>
  )
};

export default CopyAccountID;
function toast(arg0: { title: string; description: string; status: string; duration: number; isClosable: boolean; }): any {
  throw new Error('Function not implemented.');
}

