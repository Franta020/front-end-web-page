import React from "react";

function Units(props) {
  return (
    <div className="text-violet-300 border-violet-700">
      <ul className="grid grid-cols-4 py-2 bg-violet-900">
        <li className="col-span-1">name</li>
        <li className="col-span-1">recruited</li>
        <li className="col-span-1">atack</li>
        <li className="col-span-1">defense</li>
      </ul>
      {props.units.map((unit) => {
        return (
          <ul
            className="grid grid-cols-4 border-b border-violet-400"
            key={unit.name}
          >
            <li className="col-span-1">{unit.name}</li>
            <li className="col-span-1">{unit.recruited}</li>
            <li className="col-span-1">{unit.atack}</li>
            <li className="col-span-1">{unit.defense}</li>
          </ul>
        );
      })}
    </div>
  );
}

export default Units;
