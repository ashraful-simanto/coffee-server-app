import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext';

const Login = () => {
    const {login}=use(AuthContext);
    const handleSubmit=(e)=>{
        e.preventDefault();
        const form=e.target;
        const {email,password}=Object.fromEntries(new FormData(form));
        console.log(email,password);

        
        login(email,password).then(res=>{
            console.log(res.user);
            const signInInfo = {
              email,
              lastSignInTime: res.user?.metadata?.lastSignInTime,
            };
            fetch("http://localhost:3000/users",{
                method:'PATCH',
                headers:{
                    'content-type':'application/json'
                },
                body: JSON.stringify(signInInfo)

            }).then(res=>res.json()).then(data=>{
                console.log('after patch',data);
            });
        }).catch(err=>{
            console.log(err);
        });

    }
    return (
      <div className="card bg-base-100  max-w-sm mx-auto shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-5xl font-bold">Log in to your account</h1>
          <form onSubmit={handleSubmit} className="fieldset">
            
            <label className="label">Email</label>
            <input
              type="email"
              className="input"
              name="email"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              type="password"
              className="input"
              name="password"
              placeholder="Password"
            /> 
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Log In</button>
          </form>
        </div>
      </div>
    );
};

export default Login;