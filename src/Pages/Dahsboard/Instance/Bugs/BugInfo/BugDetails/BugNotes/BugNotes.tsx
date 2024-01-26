import React, { FC, useEffect, useState } from 'react';
import { Bug } from '../../../../../../../Apollo/Model/Bugs.model';
import { Box } from '@chakra-ui/react';
import '@mdxeditor/editor/style.css'
import {
  MDXEditor, 
  headingsPlugin, 
  listsPlugin, 
  quotePlugin, 
  toolbarPlugin,
  BoldItalicUnderlineToggles,
  CodeToggle,
  UndoRedo,
  tablePlugin,
  thematicBreakPlugin
} from '@mdxeditor/editor';
import './BugNotes.scss'
import { GET_Single_Bug, UPDATE_Bug_Note } from '../../../../../../../Apollo/GraphQL/Bugs.ql';
import { useMutation } from '@apollo/client';
import { GET_Instances } from '../../../../../../../Apollo/GraphQL/Instances.ql';


interface BugNotesProps {
  Bug?: Bug
}

const BugNotes: FC<BugNotesProps> = (prop) => {
  const [markdown, setMarkdown] = useState<string>('');
  const [autoSaveTimer, setAutoSaveTimer] = useState<number | null>(null);
  const [updateBugNote]  = useMutation(UPDATE_Bug_Note)
  const [status, setStatus] = useState('')
  
  // Function to save the Markdown content (replace with your saving logic)
  const handleAutoSave = (content: string) => {
    setStatus('Saving...');
    // Simulate saving by logging the content to the console
    updateBugNote({
      variables: {
        id: prop.Bug?.id,
        note: content,
      },
      onCompleted: (data: any) => {
        if (data) {
          setStatus('Auto Save');
        }
      },
      onError: (error: any) => {
        setStatus(error);
      },
      refetchQueries: [
        { 
          query: GET_Single_Bug,
          variables: { 
            id: prop.Bug?.id 
          }
        },
        {
          query: GET_Instances
        }
      ]
    });
};

  const handleMarkdownChange = (value: string) => {
    const newMarkdown = value;
    setMarkdown(newMarkdown);
  };

  useEffect(() => {
    if (markdown === '' && prop.Bug?.note) {
      setMarkdown(prop.Bug.note);
    }

    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }

    const timer = window.setTimeout(() => {
      handleAutoSave(markdown);
    }, 3000); // (2 seconds)

    setAutoSaveTimer(timer);
  }, [prop.Bug?.note, markdown]);

  return(
    <Box>
      {markdown}
      <MDXEditor
        plugins={[
          headingsPlugin(), 
          listsPlugin(), 
          quotePlugin(), 
          thematicBreakPlugin(),
          tablePlugin(),
          toolbarPlugin({
            toolbarContents: () => ( <>
              <UndoRedo />
              <BoldItalicUnderlineToggles />
              <CodeToggle />
             </>)
          })
        ]}
        markdown={markdown}
        placeholder={'Add your notes here (e.g., expected behavior, actual behavior).'}
        contentEditableClassName='notes'
        onChange={(data)=>{handleMarkdownChange(data)}} />
        <Box textAlign={'right'} px={3} my={3}>
          <small style={{color: '#949494'}}>{status}</small>
        </Box>
    </Box>
  )
}

export default BugNotes;
