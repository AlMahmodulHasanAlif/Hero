import React from "react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router";
import logo from "../assets/logo.png";
import { NavLink } from "react-router-dom";
import Spinner from "./Spinner";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm px-20">
      
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-transparent bg-clip-text underline decoration-[#9F62F2] underline-offset-4 bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
                    : ""
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="apps"
                className={({ isActive }) =>
                  isActive
                    ? "text-transparent bg-clip-text underline decoration-[#9F62F2] underline-offset-4 bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
                    : ""
                }
              >
                Apps
              </NavLink>
            </li>
            <li>
              <NavLink
                to="installed"
                className={({ isActive }) =>
                  isActive
                    ? "text-transparent bg-clip-text underline decoration-[#9F62F2] underline-offset-4 bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
                    : ""
                }
              >
                Installation
              </NavLink>
            </li>
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl">
          <img src={logo} alt="" />
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal ">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-transparent bg-clip-text underline decoration-[#9F62F2] underline-offset-4 bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
                  : ""
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="apps"
              className={({ isActive }) =>
                isActive
                  ? "text-transparent bg-clip-text underline decoration-[#9F62F2] underline-offset-4 bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
                  : ""
              }
            >
              Apps
            </NavLink>
          </li>
          <li>
            <NavLink
              to="installed"
              className={({ isActive }) =>
                isActive
                  ? "text-transparent bg-clip-text underline decoration-[#9F62F2] underline-offset-4 bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
                  : ""
              }
            >
              Installation
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <a
          href="https://github.com/AlMahmodulHasanAlif"
          target="_blank"
          className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] "
        >
         <FaGithub/> Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
