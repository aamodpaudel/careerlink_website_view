import React, { Fragment, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FAQData, LAYOUT } from "../../utils";
import { Button, Textfield } from "../../components";
import Accordion from "../../components/Accordion/Accordion";
import Pagination from "../../components/Pagination/Pagination";

const itemsPerPage = 8;
const FAQPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const filteredFAQData = FAQData.filter((item) => {
    return item.question.toLowerCase().includes(searchQuery.toLowerCase());
  });
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredFAQData.slice(indexOfFirstItem, indexOfLastItem);
  const paginate = (pageNumber: number) => {
    if (
      pageNumber < 1 ||
      pageNumber > Math.ceil(filteredFAQData.length / itemsPerPage)
    ) {
      return;
    }
    setCurrentPage(pageNumber);
  };
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };
  useEffect(() => {
    document.documentElement.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [currentItems]);
  return (
    <Fragment>
      <div className={LAYOUT + "md:mt-20"}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4 }}
          viewport={{ once: true }}
        >
          <div className="text-pink-600 font-bold text-[2.5rem] md:text-[3.5rem]">
            Frequently Asked Questions
          </div>
          <div className="text-slate-600 text-lg my-2">
            Welcome to our FAQ section, where we provide answers to common
            questions about our platform and services. If you have a question
            that's not covered here, please feel free to contact us for
            assistance.
          </div>
        </motion.div>
        <div className="py-10 flex flex-row justify-center items-center w-full lg:w-1/2 gap-9">
          <Textfield
            name="search"
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search..."
          />
          <Button className="mt-1">Search</Button>
        </div>
        {currentItems.length != 0 ? (
          currentItems.map((data, index) => (
            <Accordion
              key={index}
              index={data.id}
              question={data.question}
              answer={data.answer}
            />
          ))
        ) : (
          <div className="text-gray-500 text-lg my-2 flex flex-col justify-center items-center">
            No results found according to your search
          </div>
        )}
        <Pagination
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          totalItems={filteredFAQData.length}
          paginate={paginate}
        />
      </div>
    </Fragment>
  );
};

export default FAQPage;
