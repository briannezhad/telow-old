import React, { FC, useEffect, useState } from 'react';
import Stripe from 'stripe';
import sha256 from 'crypto-js/sha256';
import hmacSHA512 from 'crypto-js/hmac-sha512';
import Base64 from 'crypto-js/enc-base64';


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
  const [s, setS] = useState<Stripe>() 
  const [stripeAccount, setStripeAccount] = useState<any>()


  useEffect(()=>{
    if(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY && process.env.REACT_APP_STRIPE_SECRET_KEY){
      setS(new Stripe(process.env.REACT_APP_STRIPE_SECRET_KEY, {
          apiVersion: '2023-08-16',
      }))
    }
  }, [])

  useEffect(()=>{
    const getStripeAccount = async () => {
      const checkStripeUser = await s?.customers.list({email: props.user?.email})
      if(checkStripeUser){
        try {
          if(s){
            const sCustomer = await s.customers.retrieve(checkStripeUser?.data[0]?.id)
            setStripeAccount(sCustomer)
          }
        } catch (error) {
          console.log(error)
        }
      }
    }

    getStripeAccount()
  }, [s])

  useEffect(() => {
    if(props.user && stripeAccount){
      window.chatwootSettings = {
        hideMessageBubble: false,
        position: "right", 
        locale: "en", 
        type: "standard",
      };


      window.addEventListener("chatwoot:ready", () => {

        if(props.user?.id && process.env.REACT_APP_HMAC){
          const hashDigest = sha256(props.user?.id);
          const hmacDigest = Base64.stringify(hmacSHA512(hashDigest, process.env.REACT_APP_HMAC));
          // Set User
          window.$chatwoot.setUser(props.user?.id, {
            email: props.user?.email,
            name: `${props.user?.given_name} ${props.user?.family_name}`,
            avatar_url: props.user?.picture,
            phone_number: props.user?.phone_number,
            identifier_hash: hmacDigest
          });
        }
        // Custom Attribute
        window.$chatwoot.setCustomAttributes({
          stripe_id: stripeAccount.id,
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
  }, [stripeAccount, props.user])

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