import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider';

const Registar = () => {
    const { createUser, setUser } = use(AuthContext);
    const [nameError, setNameError] = useState("");
    const navigate = useNavigate();

    const handleRegister = (e)=>{
        e.preventDefault();
        // console.log(e.target);
        const form = e.target;
        const name = form.name.value;
        if(name.length < 5){
            setNameError("Name should be more than 5 character");
            return;
        }
        else{
            setNameError("");
        }
        const email = form.email.value;
        const password = form.password.value;
        console.log(name, email, password);
        createUser(email, password)
          .then((res) => {
            const user = res.user;
            // console.log(user);
            setUser(user);
            navigate("/");
            
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorMessage, errorCode)
          });
    }
    return (
      <div className="card backdrop-blur-xl bg-white/20 mx-auto mt-20  w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className="text-3xl text-white text-center font-bold py-7">
          Please Register
        </h2>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            <label className="label text-white">Name</label>
            <input name='name' type="text" className="input" placeholder="Your Name" required/>
            {nameError && <p className='text-sm text-red-700'>{nameError}</p>}
            <label className="label text-white">Email</label>
            <input name='email' type="email" className="input" placeholder="Email" required/>
            <label className="label text-white">Password</label>
            <input name='password' type="password" className="input " placeholder="Password" required/>
            <div>
              <a className="link link-hover text-white">Forgot password?</a>
            </div>
            <button type='submit' className="btn btn-neutral mt-4">Register</button>
          </fieldset>
          <p className="text-white">
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="text-red-500 underline cursor-pointer"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    );
};

export default Registar;