import { Box, Button, Grid, GridItem, Heading, useToast, Image } from '@chakra-ui/react';
import React, { FC, useEffect, useState } from 'react';
import { Bug } from '../../../../../../../API/Model/Bugs.model';
import OpenAI from 'openai';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm'
import { Create_AI_Response } from '../../../../../../../API/GraphQL/AI.ql';
import { GET_Single_Bug } from '../../../../../../../API/GraphQL/Bugs.ql';
import { useMutation } from '@apollo/client';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import {dark} from 'react-syntax-highlighter/dist/esm/styles/prism'
import markdownStyle from './Markdown.module.scss'
import { useGetUserOptions } from '../../../../../../../API/Hooks/UserOptions';
import { UserOptions } from '../../../../../../../API/Model/UserOptions.model';
import { PiBrainLight } from 'react-icons/pi';
import AIRobotArt from '../../../../../../../assets/images/AI_Robot_Art.svg'


interface BugAIProps {
  bug?: Bug
}

const BugAI: FC<BugAIProps> = (props) => {
  const [AIResponse, setAIResponse] = useState<string | undefined>('')
  const [createAIResponse]  = useMutation(Create_AI_Response)
  const userOptions: UserOptions | undefined = useGetUserOptions();
  const [openAIKey, setOpenAIKey] = useState<string>('API KEY')
  const { user } = useAuthorizer()
  const toast = useToast()


  useEffect(()=>{
    if(userOptions?.openAI){
      setOpenAIKey(userOptions?.openAI)
    }
  }, [userOptions?.openAI])

  const openai = new OpenAI({
    apiKey: openAIKey,
    dangerouslyAllowBrowser: true
  });

  useEffect(()=>{
    if(props.bug?.ai_responses[0]){
      setAIResponse(props.bug?.ai_responses[0].response)
    }else {
      setAIResponse('')
    }
  }, [props.bug])

  const generateAISolution = async (bug: Bug | undefined) =>{
    if(openAIKey == "API KEY"){
      toast({
        title: 'OpenAI Key required.',
        description: `Please add your OpenAI key in Settings -> Advanced.`,
        status: 'info',
        duration: 9000,
        isClosable: true,
      })
      return
    }
    try {
      // sk-KQzRO2yxmBoiN30onQONT3BlbkFJDmjSNEvMoBM1VpHbeLz
      const stream = await openai.chat.completions.create({
        model: userOptions.openAI_version,
        messages: [
          {
            role: 'system',
            content: `You are a Senior ${props.bug!.language} developer with a lot of knowledge, capable of solving any ${props.bug!.language} problem you see. Your knowledge of ${props.bug!.language} is the highest, and you can solve all code issues related to ${props.bug!.language}.`
          },
          { 
            role: 'user', 
            content: `Find solution for ${props.bug!.type}, code ${props.bug!.error_code} in ${props.bug!.language} language with ${props.bug!.type} message of ${props.bug!.message}. Response back in Markdown format with heading and sections.`
          },
        ],
        stream: true,
        temperature: 0.1,
      })


      let AIWrite = ""
      for await (const part of stream) {
        AIWrite += part.choices[0]?.delta?.content || ''
        setAIResponse(AIWrite)
      }
      if(props.bug) {
        onSaveAIResponse(AIWrite, Number(props.bug.id))
      }
    } catch (error: any) {
      toast({
        title: 'OpenAI',
        description: error?.message,
        status: 'error',
        duration: 9000,
        isClosable: true,
      })
    }

  }

  const onSaveAIResponse = (response: string, bug_id: number) => {
    createAIResponse({variables: {
        response: response,
        bug_id: bug_id,
        user_id: user?.id,
        api_version: userOptions.openAI_version
    }, onCompleted(data: any) {
        if(data) {
          toast({
            title: 'AI Completed',
            description: `Respond Attached ${props.bug?.domain}`,
            status: 'success',
            duration: 9000,
            isClosable: true,
          })
        }
    }, onError(error: any) {
      console.error(error)
    }, refetchQueries: [
        { query: GET_Single_Bug, variables: {id: props.bug?.id} }
    ]})
    
  }

  return(
    <Box>
        {AIResponse ? (
          <>
            <Heading as="h4" fontSize={'sm'} mt={5}>
              AI Response | {props.bug?.ai_responses[0] && props.bug?.ai_responses[0].api_version}
            </Heading>
            <Box margin={'auto'} mt={5}  p={'35px'} pt={0} >
              <ReactMarkdown 
                className={markdownStyle.markdownbody}
                children={AIResponse} 
                remarkPlugins={[remarkGfm]} 
                components={{
                  code({node, inline, className, children, ...props}) {
                    const match = /language-(\w+)/.exec(className || '')
                    return !inline && match ? (
                      <SyntaxHighlighter
                        {...props}
                        children={String(children).replace(/\n$/, '')}
                        style={dark}
                        PreTag="div"
                      />
                    ) : (
                      <code {...props} className={className}>
                        {children}
                      </code>
                    )
                  }
                }}
              
              />
          </Box>
          </>
        ): (
          <>
            <Heading as="h4" fontSize={'sm'}  mt={5}>
              AI
            </Heading>
              <Grid templateColumns="repeat(12, 1fr)" gap={6} mt={6}>
                <GridItem colSpan={4} textAlign={'end'}>
                  <Box height={'180px'} width={'180px'} background={'#F2F2F2'} borderRadius={'50%'} padding={'6%'} display={'inline-block'}>
                    <Image src={AIRobotArt} width={'100%'} height={'100%'}/>
                  </Box>
                </GridItem>
                <GridItem colSpan={6}>
                  <Box margin={'auto'}>
                    <Heading >
                      Telow AI
                    </Heading>
                    <Box mt={3} >
                      <p>Discover a Solution with TelowAI: Automatically Generate Step-by-Step Bug Fixes.</p>
                      <Button mt={3} backgroundColor={'#0D0D0D'} color={'#B4D9B6'} size='lg' onClick={()=>{generateAISolution(props.bug)}}
                        _hover={{
                          background: '#B4D9B6',
                          color: '#0D0D0D'
                        }}
                      >
                        <PiBrainLight size={20} style={{marginRight: '5px'}} /> Generate AI Solution
                      </Button>
                    </Box>
                  </Box>
                </GridItem>
              </Grid>
          </>
        )}
    </Box>
  )
}


export default BugAI;