import React, { useContext } from 'react'
import { NavLink } from 'react-router'
import { AuthContext } from '../../Auth/AuthContext/AuthContext';
import { auth } from '../../firebase/firebase.config';

const Navbar = () => {
  const { user, logout, loading, setLoading } = useContext(AuthContext);
  const links = <>
    <li><NavLink className={({ isActive }) => isActive ? "bg-green-500 text-white" : ""} to="/">Home</NavLink> </li>
    <li><NavLink className={({ isActive }) => isActive ? "bg-green-500 text-white" : ""} to="/apps">Apps</NavLink> </li>
    <li><NavLink className={({ isActive }) => isActive ? "bg-green-500 text-white" : ""} to="/installs">Installs</NavLink> </li>
    {user ? <li><NavLink className={({ isActive }) => isActive ? "bg-green-500 text-white" : ""} to="/dashborad">Dashborad</NavLink> </li> : "" }
  </>
  console.log(user)
  const handelLogut = () => {
    logout()
      .then(() => console.log('Logout Successfully'))
      .catch(err => console.log(err))
  }
  console.log(user)
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">{user ? user.displayName : "Hero io"}</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links}
        </ul>
      </div>
      <div className="navbar-end">
        {user ? <button className="btn" disabled={loading} onClick={handelLogut}>{loading ? "Loging Out" : "Logout"}</button> : <NavLink to='/signIn' className="btn">Sign in</NavLink>}
      </div>
    </div>
  )
}

export default Navbar