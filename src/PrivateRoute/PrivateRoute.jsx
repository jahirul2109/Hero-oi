import React, { useContext } from 'react'
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../Auth/AuthContext/AuthContext';

const PrivateRoute = ({children}) => {
    const {user , loading } = useContext(AuthContext)
    const location = useLocation();
    if(loading) {
      return  <h1>Loading.......</h1>
    }
    if (!user){
        return(
            <Navigate
            to= '/signIn'
            state={location.pathname}
            replace
            ></Navigate>
        )
    }
    return children
}

export default PrivateRoute