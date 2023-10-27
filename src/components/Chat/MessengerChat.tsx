import React, { useEffect, useRef } from "react";
import { FB_PAGE_ID } from "../../utils";

declare global {
  interface Window {
    fbAsyncInit: () => void;
    FB: any;
  }
}

const MessengerChat: React.FC = () => {
  const MessengerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (MessengerRef.current) {
      MessengerRef.current.setAttribute("page_id", FB_PAGE_ID);
      MessengerRef.current.setAttribute("attribution", "biz_inbox");

      window.fbAsyncInit = function () {
        window.FB.init({
          xfbml: true,
          version: "v16.0",
        });
      };

      (function (d, s, id) {
        const js = d.createElement(s) as HTMLScriptElement;
        const fjs = d.getElementsByTagName(s)[0];

        if (!fjs || fjs.parentNode === null) return;

        js.id = id;
        js.src = "https://connect.facebook.net/en_US/sdk/xfbml.customerchat.js";
        fjs.parentNode.insertBefore(js, fjs);
      })(document, "script", "facebook-jssdk");
    }
  }, []);

  return (
    <>
      <div id="fb-root"></div>
      <div
        ref={MessengerRef}
        id="fb-customer-chat"
        className="fb-customerchat z-50"
      ></div>
    </>
  );
};

export { MessengerChat };
