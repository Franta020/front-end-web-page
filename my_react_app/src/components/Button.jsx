import React from "react";

function Button(props) {
  return (
    <button
      className="text-xl px-3 py-5 border-violet-300 bg-violet-800 text-violet-200 w-full rounded-md
          hover:bg-violet-500 cursor-pointer transition-color duration-300 shadow-xl"
      onClick={props.onClick}
      type={props.type}
    >
      {props.text}
    </button>
  );
}

export default Button;
