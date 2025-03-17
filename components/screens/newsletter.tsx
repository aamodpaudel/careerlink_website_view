import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle, Mail } from "lucide-react";
import { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setEmail("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="lg:w-1/2 w-full max-w-md lg:max-w-none"
    >
      <div className="rounded-xl overflow-hidden relative border border-pink-200 bg-white/80 backdrop-blur-sm shadow-lg">
        <div className="relative p-6 md:p-8">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <div className="flex items-center mb-2">
                    <div className="flex items-center justify-center h-7 w-7 rounded-full bg-pink-100 mr-2 text-pink-600">
                      <Mail className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-base font-medium text-pink-600">
                      CAREER INSIDER
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Get exclusive career insights
                  </h3>

                  <div className="h-1 w-12 mb-3 bg-pink-500 rounded-full" />

                  <p className="text-gray-600 mb-6">
                    Subscribe to our newsletter and receive weekly career
                    advice, industry trends, and job opportunities.
                  </p>
                </div>

                <form onSubmit={handleSubscribe} className="space-y-5">
                  <div className="relative">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Email address
                    </label>
                    <div className="relative">
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-4 pr-10 py-2 border-pink-100 focus:border-pink-500 focus:ring-pink-200 rounded-lg text-base w-full bg-white"
                        required
                      />
                      <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-pink-400 h-4 w-4" />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200 shadow-md shadow-pink-500/10 hover:shadow-pink-500/20"
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "linear",
                        }}
                        className="h-5 w-5 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <span className="flex items-center justify-center">
                        Subscribe Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </span>
                    )}
                  </Button>
                </form>
                <p className="text-xs text-gray-600 flex items-center">
                  <svg
                    className="h-3 w-3 mr-1 text-pink-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  We respect your privacy. Unsubscribe anytime.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                }}
                className="bg-white rounded-lg p-6 flex flex-col items-center justify-center border border-pink-100"
              >
                <div className="bg-pink-100 p-3 rounded-full mb-4">
                  <CheckCircle className="text-pink-600 h-6 w-6" />
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">
                  You're in!
                </h4>
                <p className="text-gray-600 text-center mb-3">
                  Thanks for subscribing to our newsletter!
                </p>
                <p className="text-sm text-gray-500 text-center">
                  Check your inbox for a confirmation email and exciting career
                  content.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
