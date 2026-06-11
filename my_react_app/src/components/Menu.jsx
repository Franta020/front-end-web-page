import React from "react";

function Menu(props) {
  return (
    <button
      className="py-3 sm:row-span-1 bg-violet-800 h-full text-violet-200 
    text-lg hover:bg-violet-600 cursor-pointer"
      type={props.type}
      onClick={props.onClick}
      name={props.name}
    >
      {props.text}
    </button>
  );
}
export default Menu;
