import React, { useEffect, useState } from "react";

export default function useLoginManager(
  initial = {
    isRegistered: true,
    isLoggedIn: true,
    email: "",
    password: "",
    repeatedPassword: "",
  },
) {
  const [error, setError] = useState("");
  const [users, setUserss] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });
  const [isRegistered, setIsregistered] = useState(initial.isRegistered);
  const [isLoggedIn, setIsLoggedIn] = useState(initial.isLoggedIn);
  const [userInfo, setUserInfo] = useState({
    email: initial.email,
    password: initial.password,
    repeatedPassword: initial.repeatedPassword,
  });

  function handleChange(e) {
    const { value, name } = e.target;
    setUserInfo((prev) => ({ ...prev, [name]: value }));
  }

  function toggleRegistered() {
    setIsregistered((prev) => !prev);
    setError("");
  }

  function validation() {
    if (!userInfo.email.trim()) return "Email is required";
    if (!userInfo.password.trim()) return "You have to enter a passowrd";
    if (userInfo.password.length < 8)
      return "Password has to be at least 8 symbols long";
    if (!isRegistered) {
      if (userInfo.password !== userInfo.repeatedPassword)
        return "Passwords do not match!";
    }
    return "";
  }

  function handleLogin() {
    const validationError = validation();

    if (validationError) {
      setError(validationError);
      return;
    }
    const userExists = users.find((user) => user.email === userInfo.email);

    if (!userExists) {
      setError("user not found");
      return;
    }
    if (userExists.password !== userInfo.password) {
      setError("incorrect password");
      return;
    }
    setIsLoggedIn(true);
    setError("");

    console.log("user Loged in");
  }

  function handleRegister() {
    const validationError = validation();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setUserss((prev) => [
      ...prev,
      { email: userInfo.email, password: userInfo.password },
    ]);

    setUserInfo({ email: "", password: "", repeatedPassword: "" });
    setIsregistered(true);
  }

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  function handleSubmit(e) {
    e.preventDefault();
    if (isRegistered) {
      handleLogin();
    } else {
      handleRegister();
    }
  }
  return {
    isRegistered,
    isLoggedIn,
    error,
    users,
    userInfo,
    handleChange,
    toggleRegistered,
    handleSubmit,
  };
}
