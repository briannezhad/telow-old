import { Box, Button, Card, CardBody, Flex, Heading, Text } from '@chakra-ui/react';
import { method } from 'lodash';
import React, { FC } from 'react';
import { BsBox } from 'react-icons/bs';
import { MdCreditCardOff, MdOutlineAttachMoney } from 'react-icons/md';
import Stripe from 'stripe';


interface AccountBalanceProps {
  customer?: Stripe.Customer
}

const AccountBalance: FC<AccountBalanceProps> = (props) => {
  return (
    <Box pl={{base: 0, md: 6}}>
      <Heading size={'sm'}>
        Account Balance
      </Heading>
        <Box mt={4}>
          <Card mb={3} style={{
                  backgroundColor: props.customer?.delinquent ? '#ffa9a9' : 'white'
              }}>
            <CardBody>
              <Flex alignItems={'center'} justifyContent={'space-between'}>
                <Box>
                  <Flex alignItems={'center'}>
                    <Box>
                      <MdOutlineAttachMoney />
                    </Box>
                    <Text fontWeight={'bold'} textTransform={'uppercase'}>{props.customer?.balance} {props.customer?.delinquent && (<>Past Due</>)}</Text>
                  </Flex>
                </Box>
              </Flex>
            </CardBody>
          </Card>
        </Box>
    </Box>
  )
}

export default AccountBalance;
