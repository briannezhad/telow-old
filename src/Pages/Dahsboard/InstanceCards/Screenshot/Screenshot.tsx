import React, { FC, useEffect, useState } from 'react';
import {Image} from '@chakra-ui/react'
import axios from 'axios';

interface ScreenshotProps {
  url: string
}

const Screenshot: FC<ScreenshotProps> = (props) => {
  const [screenshot, setScreenshot] = useState<any>();
  useEffect(()=>{
    if(process.env.REACT_APP_EXPRESS_API_URL){


      const fetchAndCacheScreenshot = (url: string) => {
        const localStorageKey = `screenshot_${url}`;
        const expirationKey = `screenshot_expiration_${url}`;
        const expirationDuration = 24 * 60 * 60 * 1000; // 1 day in milliseconds
      
        // Check if the image is already cached
        const cachedImage = localStorage.getItem(localStorageKey);
        const cachedExpiration = localStorage.getItem(expirationKey);
        const currentTime = Date.now();
      
        if (cachedImage && cachedExpiration) {
          // Check if the cached data is still valid
          if (currentTime < Number(cachedExpiration)) {
            return Promise.resolve(cachedImage);
          }
        }
      
        // If not cached or expired, fetch the screenshot
        return axios
          .get(`${process.env.REACT_APP_EXPRESS_API_URL}/screenshot?url=${url}`)
          .then((response) => {
            const imageDataUrl = response.data.image;
      
            // Cache the image in localStorage
            localStorage.setItem(localStorageKey, imageDataUrl);
            // Set the expiration timestamp as a string
            localStorage.setItem(expirationKey, (currentTime + expirationDuration).toString());
      
            return imageDataUrl;
          });
      };

      fetchAndCacheScreenshot(props.url)
      .then((imageDataUrl) => {
        setScreenshot(imageDataUrl);
      })
      .catch((error) => console.error('Error fetching data:', error));
    }
  }, [])
  
  
  return (
    <>
      {screenshot && 
        <Image
          objectFit={'cover'}
          objectPosition={'top'}
          src={screenshot}
          maxHeight={'110px'}
        />
      }
    </>
  )
}

export default Screenshot;
