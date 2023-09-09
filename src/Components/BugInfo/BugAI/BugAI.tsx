import { Box, Button, Heading, TabPanel, Text } from '@chakra-ui/react';
import React, { FC, useEffect, useState } from 'react';
import { Bug } from '../../../API/Model/Bugs.model';
import OpenAI from 'openai';
import { useActiveInstanceStore } from '../../../States/instancesStore';
import { useGetInstanceBugs } from '../../../API/Hooks/Bugs';
import ReactMarkdown from 'react-markdown';


interface BugAIProps {
  bug?: Bug
}

const BugAI: FC<BugAIProps> = (props) => {
  const [bug, setBug] = useState<Bug>()
  const activeInstance = useActiveInstanceStore((state) => state.instance)
  const getBugs: Bug[] | undefined = useGetInstanceBugs(activeInstance?.id);
  let relativeBugs: any = useState<Bug[]>()
  const [openAIAskPrompt, setOpenAIAskPromot] = useState<any[]>()
  const [aiResponse, setAIResponse] = useState('')

  const openai = new OpenAI({
    apiKey: process.env.REACT_APP_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true 
  });

  useEffect(()=>{

    // Get Relative Bugs base URL
    relativeBugs = getBugs?.filter((b)=>{
      if(b.URL == props.bug?.URL){
        return b !== undefined
      }
    }).map((assistant: Bug)=>{
      return {
        role: 'assistant',
        content: `This bug could possibly be relative to ${assistant.type}, code ${assistant.error_code} in ${assistant.language} language with ${assistant.type} message of ${assistant.message}`
      }
    })

    if(bug){
      setOpenAIAskPromot([
        {
          role: 'system',
          content: `You are a Senior ${bug.language} developer with a lot of knowledge, capable of solving any ${bug.language} problem you see. Your knowledge of ${bug.language} is the highest, and you can solve all code issues related to ${bug.language}.`
        },
        ...relativeBugs,
        { 
          role: 'user', 
          content: `Find solution for ${bug.type}, code ${bug.error_code} in ${bug.language} language with ${bug.type} message of ${bug.message}. Response back in Markdown format with heading and sections.`
        },
      ])
    }
    
    setBug(props.bug)

  }, [bug, aiResponse])

  const generateAISolution = async (bug: Bug | undefined) =>{
   if(bug && openAIAskPrompt){
    const stream = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: openAIAskPrompt,
      stream: true,
      temperature: 0.1
    });

    for await (const part of stream) {
      setAIResponse(v => v + part.choices[0]?.delta?.content || '')
    }
   }
  }

  return(
    <Box>
        {bug?.ai_response_id || aiResponse ? (
          <>
            <Heading as="h4" fontSize={'sm'}  color={'white'} mt={5}>
              AI Response
            </Heading>
            <Box margin={'auto'} mt={5} color={'white'} p={'35px'} pt={0}>
              <ReactMarkdown>
                {aiResponse}
              </ReactMarkdown>
            </Box>
          </>
        ): (
          <>
            <Heading as="h4" fontSize={'sm'} color={'white'} mt={5}>
              AI
            </Heading>
            <Box margin={'auto'} mt={10} width={{base: '50%'}} textAlign={'center'}>
              <Heading color={'white'}>
                Telow AI
              </Heading>
              <Box mt={3} color={'white'}>
                <p>Telow AI can now find a solution to your bug by generating steps to resolve your issue.</p>
                <Button mt={3} backgroundColor={'#A1FE01'} color={'#000'} size='sm' onClick={()=>{generateAISolution(bug)}}>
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
