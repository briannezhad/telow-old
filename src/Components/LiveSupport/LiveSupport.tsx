import React, { FC, useEffect } from 'react';


interface LiveSupportProps {}

declare global {
  interface Window {
    chatwootSettings:any
    chatwootSDK: any
  }
}

const LiveSupport: FC<LiveSupportProps> = () => {
  useEffect(() => {
    window.chatwootSettings = {
      hideMessageBubble: false,
      position: "right", 
      locale: "en", 
      type: "standard" 
    };
      
    (function(d: any, t: any ) {
      var BASE_URL="https://support.telow.com";
      var g = d.createElement(t), s = d.getElementsByTagName(t)[0];
      g.src = BASE_URL + "/packs/js/sdk.js";
      g.defer = true;
      g.async = true;
      s.parentNode?.insertBefore(g, s);

      g.onload = function() {
        window.chatwootSDK.run({
          websiteToken: process.env.REACT_APP_CHATWOOT_WEBSITE_TOKEN,
          baseUrl: BASE_URL
        })
      }
    })(document, "script");
  }, [])

  return null;
}

export default LiveSupport;
