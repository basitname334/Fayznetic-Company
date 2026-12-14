import React from "react";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/fayznetic-logo.png";

export default function Logo({ dark = true, className = "" }) {
  return (
    <Link
      to="/"
      className={`flex items-center shrink-0 ${className}`}
      aria-label="Fayznetic home"
    >
      <img
        src={logo}
        alt="Fayznetic"
        className={`h-8 w-auto sm:h-9 ${dark ? "" : "brightness-0 invert"}`}
        width={180}
        height={36}
      />
    </Link>
  );
}
