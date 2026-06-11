import React from "react";

function Header() {
  return (
    <section className="flex flex-col justify-center bg-violet-800 w-full border-b-2 border-b-violet-200">
      <h1 className="text-violet-100 text-4xl py-8">WARGAME</h1>
      <section className="flex justify-around pb-2 text-violet-300">
        <div>metal: 20</div>
        <div>credits: 40</div>
        <div>uranium: 50</div>
        <div>food: 100</div>
      </section>
    </section>
  );
}

export default Header;
