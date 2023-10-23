import React, { FC, useEffect, useState } from 'react';
import { Bug } from '../../../../../API/Model/Bugs.model';
import { Box } from '@chakra-ui/react';
import '@mdxeditor/editor/style.css'
import {
  MDXEditor, 
  MDXEditorMethods, 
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
import { GET_Single_Bug, UPDATE_Bug_Note } from '../../../../../API/GraphQL/Bugs.ql';
import { useMutation } from '@apollo/client';
import { GET_Instances } from '../../../../../API/GraphQL/Instances.ql';


interface BugNotesProps {
  Bug?: Bug
}

const BugNotes: FC<BugNotesProps> = (prop) => {
  const [markdown, setMarkdown] = useState<string>('');
  const [autoSaveTimer, setAutoSaveTimer] = useState<number | null>(null);
  const [updateBugNote]  = useMutation(UPDATE_Bug_Note)
  const [status, setStatus] = useState('')

  // Fetch and set the initial value when the component mounts
  useEffect(() => {
    if (markdown === '' && prop.Bug?.note) {
      setMarkdown(prop.Bug.note);
    }
  }, [prop.Bug?.note, markdown]); // Now it depends on prop.Bug.note and markdown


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
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }

    const timer = window.setTimeout(() => {
      handleAutoSave(markdown);
    }, 2000); // 2000 milliseconds (2 seconds)

    setAutoSaveTimer(timer);
  }, [markdown]);

  return(
    <Box color='white'>
      {markdown && 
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
        placeholder={'Add your notes here (e.g., steps to reproduce, expected behavior, actual behavior).'}
        contentEditableClassName='notes'
        onChange={(data)=>{handleMarkdownChange(data)}} />
      }
        <Box textAlign={'right'}>
          <small style={{color: '#949494'}}>{status}</small>
        </Box>
    </Box>
  )
}

export default BugNotes;
