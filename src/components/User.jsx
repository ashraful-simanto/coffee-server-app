import React, {  use, useState } from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from '../Contexts/AuthContext';

const User = () => {

   const { deleteUserInfo } = use(AuthContext);
   
    const initialUsers = useLoaderData();
    const [users,setUsers]=useState(initialUsers);

    const handleDelete=(id)=>{
        Swal.fire({
          title: "Are you sure?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          confirmButtonText: "Yes, delete it!",
        }).then((result) => {
          if (result.isConfirmed)

            fetch(`http://localhost:3000/users/${id}`,{
                method:'Delete',

            }).then(res=>res.json()).then(data=>{
              console.log(data);
              if (data.deletedCount > 0) {
                const userData = users.find((user) => user._id === id);
                const remainingUsers = users.filter((user) => user._id !== id);
                setUsers(remainingUsers);



                deleteUserInfo(userData).then(()=>{
                  console.log('user deleted from firebase');
                }).catch(err=>{
                console.log(err);
               })

              // userDeleteFromFirebase(id).then(()=>{
              //   console.log('user deleted from firebase');
              // }).catch(err=>{
              //   console.log(err);
              // })



                Swal.fire({
                  title: "Deleted!",
                  text: "User deleted successfully.",
                  icon: "success",
                });

              }
              
            })
            
        });
    }
    return (
      <div className="w-11/12 mx-auto my-10">
        <h1 className="text-3xl text-center">users : {users.length}</h1>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>
                  <label>No</label>
                </th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user._id}>
                  <th>
                    <label>{index + 1}</label>
                  </th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={user.photoUrl}
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{user.name}</div>
                        <div className="text-sm opacity-50">{user.address}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {user.email}
                  </td>
                  <td>
                    {user.phone}
                  </td>
                  <th>
                    <button className="btn btn-ghost btn-xs">Details</button>
                    <button className="btn btn-ghost btn-xs">Edit</button>
                    <button onClick={()=>handleDelete(user._id)} className="btn btn-ghost btn-xs">Delete</button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        ;
      </div>
    );
};

export default User;