import React from "react";
import Card from "./Card";

function TrainingGround(props) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 p-2 sm:p-0">
      {props.units.map((unit) => {
        return (
          <Card
            buy={props.buyUnit}
            key={unit.name}
            name={unit.name}
            cost={unit.cost}
          />
        );
      })}
      {/* <Card name={props.name} /> */}
    </div>
  );
}

export default TrainingGround;
