import { useState } from 'react'
import reactLogo from './assets/react.svg'
import React from "react";
import RegistrationForm from "./components/RegistrationForm";
import "./App.css";

function App() {
  return (
    <div className="app-wrapper">
      <RegistrationForm />
    </div>
  );
}

export default App;