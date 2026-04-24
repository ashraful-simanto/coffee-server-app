import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';
import UpdateCoffee from './UpdateCoffee';

const CoffeeCard = ({coffee,coffees,setCoffees}) => {
    const {_id,name,price,photoUrl,quantity}=coffee;

    const handleDelete=(_id)=>{
         console.log('delete id',_id);

         Swal.fire({
           title: "Are you sure?",
           text: "You won't be able to revert this!",
           icon: "warning",
           showCancelButton: true,
           confirmButtonColor: "#3085d6",
           cancelButtonColor: "#d33",
           confirmButtonText: "Yes, delete it!",
         }).then((result) => {
            console.log(result.isConfirmed)
           if (result.isConfirmed){
            fetch(`http://localhost:3000/coffees/${_id}`,{
                method:"DELETE"
            })
              .then((req) => req.json())
              .then((data) => {
                console.log("delete response", data);
                if(data.deletedCount>0){
                     Swal.fire({
                       title: "Deleted!",
                       text: "Your Coffee has been deleted.",
                       icon: "success",
                     });

                    //  removing coffees

                    const remaining = coffees.filter(cof=>cof._id !== _id);
                    setCoffees(remaining);

                }
              });
           }
            
         });

    }
    
    return (
      <div className="card card-side bg-base-100 shadow-sm border-2">
        <figure>
          <img src={photoUrl} alt={name} />
        </figure>
        <div className=" flex justify-around w-full mt-6 ">

          <div className="">
            <h2 className="card-title">{name}</h2>
            <p>Price : ${price}</p>
            <p>Quantity : {quantity}</p>
          </div>

          <div className="card-actions justify-end">
            <div className="join join-vertical space-y-3">
              <button className="btn join-item">View</button>
              <Link to={`/updateCoffee/${_id}`} className="btn join-item"
              >
                Edit
              </Link>
              <button onClick={()=>handleDelete(_id)} className="btn join-item">Delete</button>
            </div>
          </div>
        </div>
      </div>
    );
};

export default CoffeeCard;