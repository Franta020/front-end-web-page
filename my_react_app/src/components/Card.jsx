import React, { useState } from "react";

function Card(props) {
  const [order, setOrder] = useState(0);

  function handleChange(e) {
    const input = e.target.value;
    setOrder(input);
  }
  const costs = Object.entries(props.cost);
  return (
    <div className="bg-violet-500 ">
      <h3 className="bg-violet-700 py-2 rounded-t-md text-violet-300">
        {props.name}
      </h3>
      <div>
        <ul className="flex justify-around pt-1">
          {costs.map(([resource, value]) => (
            <li key={resource}>
              {resource}: {value}
            </li>
          ))}
        </ul>
        <form
          name={props.name}
          className="flex justify-around py-2 "
          value={order}
        >
          <input
            min={0}
            className="w-[40%] bg-violet-300 rounded-md py-1 focus:outline-none text-center"
            type="number"
            name={props.name}
            onChange={handleChange}
            value={order}
          />
          <button
            onClick={props.buy}
            name={props.name}
            value={order}
            type="button"
            className="w-[40%] bg-violet-800 text-violet-300 
          cursor-pointer hover:bg-violet-700 rounded-md"
          >
            Train
          </button>
        </form>
      </div>
    </div>
  );
}

export default Card;
