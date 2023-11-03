import React from "react";
import { Link } from "react-router-dom";
import { Button, Textfield } from "../../components";
import { LAYOUT, NEWSLETTER_COLOR } from "../../utils";
import { LogoIcon } from "../../assets/icons";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";

interface NewsletterFormValues {
  email: string;
}
const NewsletterSchema = Yup.object().shape({
  email: Yup.string().required("Email is required").email(),
});
const Newsletter: React.FC = () => {
  const newsletterForm = useFormik<NewsletterFormValues>({
    initialValues: {
      email: "",
    },
    validationSchema: NewsletterSchema,
    onSubmit: (values) => {
      toast.success("Newsletter subscribed successfully");
      newsletterForm.resetForm();
      console.log(values);
    },
  });
  return (
    <div
      className={
        LAYOUT + `${NEWSLETTER_COLOR} h-48 md:h-64 lg:h-96 opacity-80 mt-4`
      }
    >
      <div className="flex flex-row justify-between">
        <div className="flex flex-col md:mt-8">
          <span className="text-white text-xl font-semibold md:text-3xl lg:text-4xl lg:py-4 xl:text-5xl">
            Want product news and updates?
          </span>
          <span className="text-white text-xl font-semibold md:text-3xl lg:text-4xl xl:text-5xl">
            Sign up for our newsletter.
          </span>
          <div className="mt-2 lg:mt-12">
            <form
              className="flex flex-row justify-center items-center gap-10 xl:w-10/12"
              onSubmit={newsletterForm.handleSubmit}
            >
              <Textfield
                placeholder="Enter your email"
                onChange={newsletterForm.handleChange}
                value={newsletterForm.values.email}
                errorMessage={newsletterForm.errors.email}
                isTouched={newsletterForm.touched.email}
                onBlur={newsletterForm.handleBlur}
                name="email"
              />
              <Button
                size="small"
                color="bg-black text-white"
                className="w-40"
                onSubmit={newsletterForm.handleSubmit}
                type="submit"
              >
                Subscribe
              </Button>
            </form>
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
