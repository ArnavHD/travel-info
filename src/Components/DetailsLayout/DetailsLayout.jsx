import React from 'react';
import NavBar from '../NavBar';
import { useParams } from 'react-router';

const DetailsLayout = () => {
    const {id} = useParams();
    console.log("The id is:", id);
    return (
      <div className="min-h-screen h-32 bg-[url('/images/Rectangle_1.png')] bg-no-repeat bg-cover bg-[#C4C4C4]">
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)]/70">
          <header>
            <NavBar></NavBar>
          </header>
          <main>
            <p className='text-white'>hehe</p>
          </main>
        </div>
      </div>
    );
};

export default DetailsLayout;