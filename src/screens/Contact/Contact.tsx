import React from "react";
import { motion } from "framer-motion";
import * as Yup from "yup";
import { toast } from "react-toastify";
import {
  BoldShadowColor,
  LAYOUT,
  SECONDARY_TEXT_COLOR,
  calculateWordCount,
  namePattern,
} from "../../utils";
import { Button, Headingtext, TextArea, Textfield } from "../../components";
import { Pattern } from "../../assets/icons";
import { useFormik } from "formik";
import { submitContactForm } from "../../services/api/postService";
import { ContactDataType } from "../../types";

const contactSchema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .matches(namePattern, "Name should only contain alphabets")
    .min(3, "Name should be at least 3 characters long"),

  email: Yup.string().required("Email is required").email(),
  message: Yup.string()
    .required("Message is required")
    .test(
      "word-count",
      "Message should have a maximum of 250 words",
      (value) => {
        if (!value) return true;
        const wordCount = calculateWordCount(value);
        return wordCount <= 250;
      }
    ),
});
const Contact: React.FC = () => {
  const contactForm = useFormik<ContactDataType>({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },
    validationSchema: contactSchema,
    onSubmit: (values) => {
      contactForm.resetForm();
      toast.promise(submitContactForm(values), {
        pending: "Sending...",
        success: "Message sent successfully",
        error: "Failed to send message",
      });
    },
  });
  return (
    <>
      <div className={LAYOUT + "md:mt-20"}>
        <div className="py-10 grid grid-cols-1 xl:grid-cols-2 lg:gap-72 h-full mb-10">
          <form onSubmit={contactForm.handleSubmit}>
            <div className={`flex flex-col gap-10 ${SECONDARY_TEXT_COLOR}`}>
              <Headingtext
                title="Contact Us"
                description="We’re here to help and answer any question."
              />
              <motion.div
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col bg-white shadow-xl ${BoldShadowColor} p-10 gap-10 rounded-xl text-slate-800`}
              >
                <Textfield
                  name="name"
                  placeholder="Your Name"
                  value={contactForm.values.name}
                  onChange={contactForm.handleChange}
                  onBlur={contactForm.handleBlur}
                  errorMessage={contactForm.errors.name}
                  isTouched={contactForm.touched.name}
                  label="Name"
                  required
                />
                <Textfield
                  name="email"
                  placeholder="Your Email"
                  value={contactForm.values.email}
                  onChange={contactForm.handleChange}
                  onBlur={contactForm.handleBlur}
                  errorMessage={contactForm.errors.email}
                  isTouched={contactForm.touched.email}
                  label="Email"
                  required
                />
                <TextArea
                  name="message"
                  placeholder="Your Message"
                  value={contactForm.values.message}
                  onChange={contactForm.handleChange}
                  onBlur={contactForm.handleBlur}
                  errorMessage={contactForm.errors.message}
                  isTouched={contactForm.touched.message}
                  required
                  label="Message"
                />
                <Button
                  size="small"
                  variant="primary"
                  onSubmit={contactForm.handleSubmit}
                  type="submit"
                  className="w-32"
                >
                  Send
                </Button>
              </motion.div>
            </div>
          </form>
          <div className="hidden xl:block xl:scale-110 2xl:scale-125 overflow-hidden">
            <Pattern />
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
