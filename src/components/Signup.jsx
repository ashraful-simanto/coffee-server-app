import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import { Form } from 'react-router';
import Swal from 'sweetalert2';


const Signup = () => {
  const { createUser } = use(AuthContext);
  console.log(createUser);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form=e.target;
    const {email,password,...restFormData}=Object.fromEntries(new FormData(form));
   
    createUser(email, password).then(res=>{
      console.log(res.user);

       const userProfile = {
         email,
         ...restFormData,
         creationTime: res?.user.metadata?.creationTime,
         lastSignInTime: res?.user.metadata?.lastSignInTime
       };

      fetch('http://localhost:3000/users',{
        method:'POST',
        headers:{
          'content-type':'application/json'
        },
        body:JSON.stringify(userProfile)
      }).then(res=>res.json()).then(data=>{
        console.log(data);
        
        if (data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your account has been created successfully",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      })
    }).catch(err=>{
      console.log(err);
    })
     console.log(email, password);
  }
    return (
      
         
          <div className="card bg-base-100  max-w-sm mx-auto shrink-0 shadow-2xl">
            <div className="card-body">
              <h1 className="text-5xl font-bold">Sign up now!</h1>
              <form onSubmit={handleSubmit} className="fieldset">
                
                <label className="label">Name</label>
                <input
                  type="text"
                  className="input"
                  name='name'
                  placeholder="Name"
                />
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input"
                  name='email'
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <input
                  type="password"
                  className="input"
                  name='password'
                  placeholder="Password"
                />
                <label className="label">Phone</label>
                <input
                  type="text"
                  className="input"
                  name='phone'
                  placeholder="Phone Number"
                />
                <label className="label">Address</label>
                <input
                  type="text"
                  className="input"
                  name='address'
                  placeholder="Address"
                />
                <label className="label">Photo Url</label>
                <input
                  type="text"
                  className="input"
                  name='photoUrl'
                  placeholder="Photo URL"
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">Sign Up</button>
              </form>
            </div>
          </div>
       
    );
};

export default Signup;