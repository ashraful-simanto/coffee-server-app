import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import CoffeeCard from './CoffeeCard';

const Home = () => {
    const initialCoffee = useLoaderData();
    const [coffees, setCoffees] = useState(initialCoffee);
    console.log(coffees);
    return (
        <div className=' grid grid-cols-1 md:grid-cols-2 gap-4 '>
            {
                coffees.map(coffee=>{
                    return <CoffeeCard key={coffee._id} 
                    coffees={coffees}
                    setCoffees={setCoffees}
                    coffee={coffee}
                    
                    ></CoffeeCard>
                })
            }
        </div>
    );
};

export default Home;