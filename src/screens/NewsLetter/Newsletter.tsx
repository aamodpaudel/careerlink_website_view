import React from "react";
import { Link } from "react-router-dom";
import { Button, Textfield } from "../../components";
import { LAYOUT, NEWSLETTER_COLOR } from "../../utils";
import { LogoIcon } from "../../assets/icons";

const Newsletter: React.FC = () => {
  return (
    <div
      className={
        LAYOUT + `${NEWSLETTER_COLOR} h-48 md:h-64 lg:h-96 opacity-80 mt-4`
      }
    >
      <div className="flex flex-row justify-between">
        <div className="flex flex-col md:mt-8">
          <span className="text-white text-xl font-semibold md:text-3xl lg:text-5xl lg:py-4">
            Want product news and updates?
          </span>
          <span className="text-white text-xl font-semibold md:text-3xl lg:text-5xl">
            Sign up for our newsletter.
          </span>
          <div className="mt-2 lg:mt-12">
            <div className="flex flex-row gap-10 xl:w-10/12">
              <Textfield placeholder="Enter your email" />
              <Button size="small" color="bg-black text-white" className="w-40">
                Subscribe
              </Button>
            </div>
            <div className="mt-2">
              <span>
                We care about your data. Read our{" "}
                <Link to="/privacy-policy" className="text-white font-medium">
                  privacy policy.
                </Link>
              </span>
            </div>
          </div>
        </div>
        <div className="hidden lg:block lg:-mt-3">
          <LogoIcon />
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
