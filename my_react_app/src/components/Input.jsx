import React from "react";

function Input(prosp) {
  return (
    <input
      className="border-violet-500 border rounded-md px-2 py-3 w-sm focus:outline
       focus:outline-violet-800 shadow-md"
      type={prosp.type}
      name={prosp.name}
      onChange={prosp.onChange}
      value={prosp.value}
      placeholder={prosp.placeholder}
    />
  );
}

export default Input;
