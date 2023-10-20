import React, { FC, useEffect, useState } from 'react';
import {Image} from '@chakra-ui/react'
import axios from 'axios';

interface ScreenshotProps {
  url: string
}

const Screenshot: FC<ScreenshotProps> = (props) => {
  const [screenshot, setScreenshot] = useState<any>();
  const expressURL = `${window.location.protocol}//${window.location.hostname}:5001`
  useEffect(()=>{
    if(expressURL){
      const fetchCurrentScreenshot = async (url: string) => {
        
        try {
          axios
          .get(`${expressURL}/screenshot?url=${url}`)
          .then((response) => {
            const imageDataUrl = response.data.image;
            setScreenshot(imageDataUrl);
          })
          .catch((error) => console.error('Error fetching data:', error));
        } catch (error) {
          throw error;
        }
      }
      fetchCurrentScreenshot(props.url)
    }
  }, [])
  
  
  return (
    <>
      {screenshot && 
        <Image
          src={screenshot}
        />
      }
    </>
  )
}

export default Screenshot;
