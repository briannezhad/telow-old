import React, { FC, useEffect } from 'react';


interface LiveSupportProps {
  user?: User
}

declare global {
  interface Window {
    chatwootSettings:any
    chatwootSDK: any,
    $chatwoot: any
  }
}

const LiveSupport: FC<LiveSupportProps> = (props) => {
  useEffect(() => {
    if(props.user){
      window.chatwootSettings = {
        hideMessageBubble: false,
        position: "right", 
        locale: "en", 
        type: "standard",
        darkMode: "auto",
      };
      window.addEventListener("chatwoot:ready", function () {
        window.$chatwoot.setUser(props.user?.id, {
          email: props.user?.email,
          name: `${props.user?.given_name} ${props.user?.family_name}`,
          avatar_url: props.user?.picture,
          phone_number: props.user?.phone_number,
          identifier_hash: 'szHuJHjqFmo7WrKMZP21CuYh'
        });
      });

        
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
    }
  }, [])

  return null;
}

export default LiveSupport;

interface User {
  id: string;
  email: string;
  preferred_username: string;
  email_verified: boolean;
  signup_methods: string;
  given_name?: string | null;
  family_name?: string | null;
  middle_name?: string | null;
  nickname?: string | null;
  picture?: string | null;
  gender?: string | null;
  birthdate?: string | null;
  phone_number?: string | null;
  phone_number_verified?: boolean | null;
  roles?: string[];
  created_at: number;
  updated_at: number;
  is_multi_factor_auth_enabled?: boolean;
}