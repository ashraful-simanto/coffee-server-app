import React from 'react';
import Swal from 'sweetalert2';

const AddCoffee = () => {

    const handleSubmit =(e)=>{
        e.preventDefault();
        const form = e.target;
        // const name = form.name.value;
        // const chef = form.chef.value;
        // const supplier = form.supplier.value;
        // const taste = form.taste.value;
        // const category = form.category.value;
        // const details = form.details.value;
        // const photoUrl = form.photoUrl.value;

        // const newCoffee = {name, chef, supplier, taste, category, details, photoUrl};
        //  console.log(newCoffee);

        const formData = new FormData(form);
        const coffeeData = Object.fromEntries(formData.entries());
        console.log(coffeeData);

        fetch("http://localhost:3000/addCoffee",{
            method:"POST",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify(coffeeData)

        }).then(res=>res.json()).then(data=>{
           if(data.insertedId){
            Swal.fire({
              title: "New Coffee Added Successfully",
              icon: "success",
              draggable: true,
            });
            // form.reset();
           }
        });
    }
    return (
      <div className=" p-24">
        <div className=" p-12 text-center space-y-4">
          <h1 className="text-6xl">Add New Coffee</h1>
          <p>
            It is a long established fact that a reader will be distraceted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has a more-or-less normal
            distribution of letters, as opposed to using Content here.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Name</label>
              <input
                type="text"
                className="input w-full"
                name="name"
                placeholder="Enter coffee name"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Quantity</label>
              <input
                type="number"
                className="input w-full"
                name="quantity"
                placeholder="Enter quantity"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Supplier</label>
              <input
                type="text"
                className="input w-full"
                name="supplier"
                placeholder="Enter supplier name"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Taste</label>
              <input
                type="text"
                className="input w-full"
                name="taste"
                placeholder="Enter coffee taste"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Price</label>
              <input
                type="number"
                className="input w-full"
                name="price"
                placeholder="Enter coffee price"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
              <label className="label">Details</label>
              <input
                type="text"
                className="input w-full"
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
              name="photoUrl"
              placeholder="Enter photo URL"
            />
          </fieldset>

          <input type="submit" className="btn btn-primary w-full" value="Add Coffee" />
        </form>
      </div>
    );
};

export default AddCoffee;