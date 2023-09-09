import { Box, Button, Heading, TabPanel } from '@chakra-ui/react';
import React, { FC, useEffect, useState } from 'react';
import { Bug } from '../../../API/Model/Bugs.model';


interface BugAIProps {
  bug?: Bug
}

const BugAI: FC<BugAIProps> = (props) => {
  const [bug, setBug] = useState<Bug>()

  useEffect(()=>{
    console.log(process.env.OPENAI_SECRET_KEY)
    setBug(props.bug)
  }, [])

  return(
    <Box>
        {bug?.ai_response_id ? (
          <></>
        ): (
          <>
            <Heading as="h4" fontSize={'sm'} color={'white'} mt={5}>
              AI
            </Heading>
            <Box margin={'auto'} mt={10} width={{base: '50%'}} textAlign={'center'}>
              <Heading color={'white'}>
                Artificial Intelligence (AI)
              </Heading>
              <Box mt={3} color={'white'}>
                <p>Telow AI can now find a solution to your bug by generating steps to resolve your issue.</p>
                <Button mt={3} backgroundColor={'#A1FE01'} color={'#000'} size='sm'>
                  Find A Solution Now
                </Button>
              </Box>
            </Box>
          </>
        )}
    </Box>
  )
}

export default BugAI;
