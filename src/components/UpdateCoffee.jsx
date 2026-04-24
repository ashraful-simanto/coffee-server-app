import React from 'react';
import { } from 'react-router';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateCoffee = () => {

    

    const {_id, name, quantity, supplier, taste, price, details, photoUrl}= useLoaderData();
    // console.log(coffee);

    const handleUpdate=(e)=>{
        e.preventDefault();
        const form=e.target;
        const formdata = new FormData(form);
        const updatedData = Object.fromEntries(formdata.entries());
            console.log(updatedData);

            

            fetch(`http://localhost:3000/coffees/${_id}`, {
              method: "PUT",
              headers: {
                "content-type": "application/json",
              },
              body: JSON.stringify(updatedData ),
            })
              .then((res) => res.json())
              .then((data) => {
                console.log("update response", data);

                if(data.modifiedCount>0){
                    Swal.fire({
                      position: "top-end",
                      icon: "success",
                      title: "Coffee Updated Successfully",
                      showConfirmButton: false,
                      timer: 1500,
                    });
                }
              });
    }
    return (
      <div className=" p-24">
        <div className=" p-12 text-center space-y-4">
          <h1 className="text-6xl">Update Coffee</h1>
          <p>
            It is a long established fact that a reader will be distraceted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has a more-or-less normal
            distribution of letters, as opposed to using Content here.
          </p>
        </div>

        <form onSubmit={handleUpdate}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Name</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={name}
                name="name"
                placeholder="Enter coffee name"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Quantity</label>
              <input
                type="number"
                className="input w-full"
                defaultValue={quantity}
                name="quantity"
                placeholder="Enter quantity"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Supplier</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={supplier}
                name="supplier"
                placeholder="Enter supplier name"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Taste</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={taste}
                name="taste"
                placeholder="Enter coffee taste"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Price</label>
              <input
                type="number"
                className="input w-full"
                defaultValue={price}
                name="price"
                placeholder="Enter coffee price"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Details</label>
              <input
                type="text"
                className="input w-full"
                defaultValue={details}
                name="details"
                placeholder="Enter coffee details"
              />
            </fieldset>
          </div>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box my-6  border p-4">
            <label className="label">Photo Url</label>
            <input
              type="text"
              className="input w-full"
                defaultValue={photoUrl}
              name="photoUrl"
              placeholder="Enter photo URL"
            />
          </fieldset>

          <input
            type="submit"
            className="btn btn-primary w-full"
            value="Update Coffee"
          />
        </form>
      </div>
    );
};

export default UpdateCoffee;