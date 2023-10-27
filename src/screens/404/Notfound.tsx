import React, { Fragment } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components";

const Notfound: React.FC = () => {
  return (
    <Fragment>
      <div className="grid min-h-full place-items-center px-6 lg:px-8 mt-32">
        <div className="text-center">
          <p className="text-base font-semibold text-red-600">404</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-800 sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-6 text-base leading-7 text-slate-600">
            Sorry, we couldn’t find the page you’re looking for.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link to="/">
              <Button size="small">Go back home</Button>
            </Link>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Notfound;
