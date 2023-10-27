import React from "react";

interface TextfieldProps {
  placeholder: string;
}

const Textfield: React.FC<TextfieldProps> = (props) => {
  return (
    <input
      type="text"
      className="w-full border border-slate-400 p-2 rounded-md outline-none"
      placeholder={props.placeholder}
    />
  );
};

export { Textfield };
