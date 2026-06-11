import React, { useState } from "react";
import Menu from "./Menu";
import ViewPort from "./ViewPort";

function MainPage() {
  const [menu, setMenu] = useState("");
  const tabs = ["Units", "Training ground", "Research", "Battles", "Resources"];
  function handleMenu(e) {
    const input = e.target.name;
    setMenu(input);
    console.log(input);
  }
  return (
    <div className="w-full">
      {/* MOBILE */}
      <div className="flex flex-col gap-5 sm:hidden">
        {tabs.map((tab, index) => (
          <div key={index} className="flex flex-col">
            <Menu name={tab} text={tab} type="button" onClick={handleMenu} />
            {menu === tab && <ViewPort name={tab} />}
          </div>
        ))}
      </div>
      {/* DESKTOP */}
      <div className="hidden sm:flex gap-5 w-full">
        <div className="hidden sm:grid sm:grid-rows-10 gap-2 w-[30%] bg-violet-950">
          {tabs.map((tab, index) => (
            <Menu
              key={index}
              name={tab}
              text={tab}
              type="button"
              onClick={handleMenu}
            />
          ))}
        </div>
        {menu && <ViewPort name={menu} />}
      </div>
    </div>
  );
}
export default MainPage;
