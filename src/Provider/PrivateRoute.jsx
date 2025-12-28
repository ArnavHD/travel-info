import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';
import Loader from '../Components/Pages/Loader';


const PrivateRoute = ({children}) => {
    const {user, loading } = use(AuthContext);

    const location = useLocation()

    if(loading){
        return <Loader></Loader>;
    }
    // console.log(user);
    if(user && user?.email){
        return children;
    }
    return <Navigate state={location.pathname} to="/auth/login"></Navigate>
};

export default PrivateRoute;