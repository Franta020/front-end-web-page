import React, { useState } from "react";
import Login from "./Login";
import Header from "./Header";
import useLogInManager from "./LoginManager.js";
import MainPage from "./MainPage.jsx";

function App() {
  const loginManager = useLogInManager();
  return (
    <div className="flex gap-5 flex-col  justify-center text-center items-center">
      <Header />
      {!loginManager.isLoggedIn ? <Login {...loginManager} /> : <MainPage />}
    </div>
  );
}

export default App;
