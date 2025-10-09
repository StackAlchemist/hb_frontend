import React from "react";

export const BasicInput = ({
  id,
  label,
  placeholder,
  onChange,
  type,
  name,
  required,
  value,
  readOnly,
  pattern,
  maxLength,
}) => {
  return (
    <div className="w-full flex flex-col gap-3">
      <label className="text-xs" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        readOnly={readOnly}
        value={value}
        placeholder={placeholder}
        name={name}
        type={type}
        required={required}
        onChange={onChange}
        pattern={pattern}
        maxLength={maxLength}
        className={`w-full h-12 text-secondary-white rounded-xl px-4 text-xs border border-bright-blue/30 outline-none resize-none`}
      />
    </div>
  );
};

const Input = {
  BasicInput,
};

export default Input;
