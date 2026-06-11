import React from "react";
import TrainingGround from "./TrainingGround";
import Units from "./Units";
import useUnitsManager from "./UnitsManager";
import UnitsManager from "./UnitsManager";

function ViewPort(props) {
  const unitsMnanager = useUnitsManager();
  return (
    <div className="w-full sm:w-[60%]">
      {props.name === "Training ground" && (
        <TrainingGround {...unitsMnanager} name="Soldiers" />
      )}
      {props.name === "Units" && <Units {...unitsMnanager} />}
    </div>
  );
}

export default ViewPort;
