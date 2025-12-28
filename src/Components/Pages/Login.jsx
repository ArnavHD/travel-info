import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider';

const Login = () => {
    const {signIn} = use(AuthContext);
    const [error, setError] = useState("");
    const location = useLocation();
    // console.log(location);
    const navigate = useNavigate();
    const handleLogin = (e)=>{
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        // console.log(email ,password);
        signIn(email, password)
          .then((res) => {
            const user = res.user;
            // console.log(user);
            navigate(`${location.state ? location.state : "/"}`);
          })
          .catch((error) => {
            // const errorCode = error.code;
            const errorMessage = error.message;
            // alert(errorCode, errorMessage);
            setError(errorMessage);
          });
    }
    return (
      <div className="card backdrop-blur-xl bg-white/20 mx-auto mt-28  w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className="text-3xl text-white text-center font-bold pt-9">
          Login to Continue
        </h2>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">
            <label className="label text-white">Email</label>
            <input name='email' type="email" className="input" placeholder="Email" required/>
            <label className="label text-white">Password</label>
            <input name='password' type="password" className="input" placeholder="Password" required/>
            <div>
              <a className="link link-hover text-white">Forgot password?</a>
            </div>
            {error && <p className='text-red-700'>{error}</p>}
            <button type='submit' className="btn btn-neutral mt-4">Login</button>
          </fieldset>
          <p className="text-white">
            New to the site?{" "}
            <Link
              to="/auth/registar"
              className="text-red-500 underline cursor-pointer"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    );
};

export default Login;