import React, { useState } from "react";

function UnitsManager() {
  const [units, SetUnits] = useState([
    {
      name: "Soldier",
      recruited: 0,
      cost: { Credits: 10, Food: 2 },
      atack: 10,
      defense: 5,
    },
    {
      name: "Mech",
      recruited: 0,
      cost: { Credits: 20, Uranium: 3 },
      atack: 15,
      defense: 10,
    },
    {
      name: "Spec-op",
      recruited: 0,
      cost: { Credits: 20, Food: 4 },
      atack: 18,
      defense: 8,
    },
    {
      name: "Tank",
      recruited: 0,
      cost: { Credits: 50, Uranium: 10 },
      atack: 30,
      defense: 20,
    },
    {
      name: "Helicopter",
      recruited: 0,
      cost: { Credits: 40, Uranium: 6 },
      atack: 20,
      defense: 8,
    },
    {
      name: "artilery",
      recruited: 0,
      cost: { Credits: 30, Food: 10 },
      atack: 20,
      defense: 5,
    },
    {
      name: "Jet-Fighter",
      recruited: 0,
      cost: { Credits: 80, Uranium: 15 },
      atack: 40,
      defense: 10,
    },
  ]);

  function buyUnit(e) {
    e.preventDefault();
    const { name, value } = e.target;
    console.log(name);
    console.log(value);

    // TODO Figure aout a way to add bought units
  }
  function lostUnit() {
    console.log("You loset some units in battle");
  }
  return {
    units,
    buyUnit,
    lostUnit,
  };
}

export default UnitsManager;
