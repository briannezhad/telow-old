import { Box, Button, Heading, TabPanel } from '@chakra-ui/react';
import React, { FC, useEffect, useState } from 'react';
import { Bug } from '../../../API/Model/Bugs.model';


interface BugAIProps {
  bug?: Bug
}

const BugAI: FC<BugAIProps> = (props) => {
  const [bug, setBug] = useState<Bug>()

  useEffect(()=>{
    setBug(props.bug)
  }, [])

  return(
    <TabPanel>
      <Box height={'100vh'}>
        {bug?.ai_response_id ? (
          <></>
        ): (
          <Box margin={'auto'} mt={8} width={{base: '50%'}} textAlign={'center'}>
            <Heading>
              Artificial Intelligence (AI)
            </Heading>
            <Box mt={3}>
              <p>Telow AI can now find a solution to your bug by generating steps to resolve your issue. <br />Press the button below.</p>
              <Button mt={3} backgroundColor={'#A1FE01'} color={'#000'} size='sm'>
                Generate Solution
              </Button>
            </Box>
          </Box>
        )}
      </Box>
    </TabPanel>
  )
}

export default BugAI;
