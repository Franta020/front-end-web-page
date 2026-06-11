import React, { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import useLoginManager from "./LoginManager.js";

function Login({
  isRegistered,
  isLoggedIn,
  userInfo,
  users,
  error,
  handleChange,
  toggleRegistered,
  handleSubmit,
}) {
  return (
    <div className="flex flex-col gap-10 justify-center bg-violet-200  p-10 rounded-2xl">
      <h1 className="text-4xl font-medium text-violet-800">
        {isRegistered ? "Login" : "Register"}
      </h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-4  text-violet-800 "
      >
        <Input
          type="email"
          name="email"
          onChange={handleChange}
          placeholder="email"
          value={userInfo.email}
        />
        <Input
          type="password"
          name="password"
          onChange={handleChange}
          placeholder="Password"
          value={userInfo.password}
        />
        {!isRegistered && (
          <Input
            type="password"
            name="repeatedPassword"
            onChange={handleChange}
            placeholder="Repeat password"
            value={userInfo.repeatedPassword}
          />
        )}

        {isRegistered ? (
          <Button type="submit" text="Login" />
        ) : (
          <Button type="submit" text="Register" />
        )}

        {error && <p className="text-red-600 ">{error}</p>}

        <div className="flex">
          <p className="text-violet-600">
            {isRegistered
              ? "don't have account yet? "
              : "already have an acount"}
          </p>
          <button
            className="px-1 cursor-pointer text-violet-700 hover:text-violet-950"
            type="button"
            onClick={toggleRegistered}
          >
            {isRegistered ? "register here" : "Login here"}
          </button>
          <p>
            {users.email} {users.password}
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
