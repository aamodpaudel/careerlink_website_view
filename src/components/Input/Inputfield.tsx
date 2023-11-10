import { ChangeEvent, ChangeEventHandler } from "react";
import { MaxWords, calculateWordCount } from "../../utils";

interface TextInputProps {
  name: string;
  placeholder?: string;
  label?: string;
  errorMessage?: string;
  isTouched?: boolean;
  required?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string;
  onBlur?: (e: ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}

export const Textfield: React.FC<TextInputProps> = ({
  name,
  placeholder,
  label,
  errorMessage,
  required,
  isTouched,
  onChange,
  onBlur,
  value,
  type,
}) => {
  return (
    <div className="flex w-full flex-col">
      <label htmlFor={name}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type ? type : "text"}
        name={name}
        placeholder={placeholder}
        className={`mt-2 h-12 w-full rounded-lg border ${
          isTouched && !errorMessage ? " border-teal-600" : "border-gray-300"
        } bg-gray-50 px-6 py-2 focus:outline-none focus:border-pink-600 focus:border-1`}
        onChange={onChange}
        onBlur={onBlur}
        value={value}
      />
      {isTouched && errorMessage && (
        <span className="text-sm italic text-red-500">{errorMessage}</span>
      )}
    </div>
  );
};

interface TextAreaProps {
  name: string;
  placeholder?: string;
  label: string;
  errorMessage?: string;
  isTouched?: boolean;
  required?: boolean;
  onChange?: ChangeEventHandler;
  value?: string;
  onBlur?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}

export const TextArea: React.FC<TextAreaProps> = ({
  name,
  placeholder,
  label,
  errorMessage,
  required,
  isTouched,
  onChange,
  onBlur,
  value,
}) => {
  const wordCount = value ? calculateWordCount(value) : 0;
  const remainingWords = MaxWords - wordCount;
  return (
    <div className="flex w-full flex-col">
      <label htmlFor={name}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        name={name}
        placeholder={placeholder}
        className={`mt-2 h-32 w-full rounded-lg border ${
          isTouched && !errorMessage ? "border-teal-600" : "border-gray-300"
        } bg-gray-50 px-6 py-2 focus:outline-none  focus:border-pink-600`}
        onChange={onChange}
        onBlur={onBlur}
        value={value}
      />
      {isTouched && errorMessage && (
        <span className="text-sm italic text-red-500">{errorMessage}</span>
      )}
      <div className="text-sm text-gray-500">
        Remaining Words:{" "}
        <span
          className={wordCount > MaxWords ? "text-red-500" : "text-teal-600"}
        >
          {remainingWords}
        </span>
      </div>
    </div>
  );
};
