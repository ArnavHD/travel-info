import React from 'react';
import NavBar from '../NavBar';
import { useLoaderData, useNavigate, useParams } from 'react-router';

const DetailsLayout = () => {
    const {id} = useParams();
    // console.log("The id is:", id);
    const cardData = useLoaderData();
    const oneData = cardData.find(one=> one.id == id);

    const navigate = useNavigate();
    const handleNavigate = ()=>{
        navigate("/");
    }
    return (
      <div className="min-h-screen h-32 bg-[url('/images/Rectangle_1.png')] bg-no-repeat bg-cover bg-[#C4C4C4]">
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)]/70">
          <header>
            <NavBar></NavBar>
          </header>
          <main className="mx-36 flex justify-around items-center mt-36">
            <div className="w-1/2 space-y-4">
              <h1 className="text-6xl text-white font-bold">{oneData.title}</h1>
              <p className="text-white">{oneData.description}</p>
              <button onClick={handleNavigate} className='btn bg-amber-400 border-none shadow-none'>Back to Home</button>
            </div>

            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
              <div className="card-body">
                <fieldset className="fieldset">
                  <label className="label">Origin</label>
                  <input
                    type="email"
                    className="input"
                    placeholder="Starting Point"
                  />
                  <label className="label">Destination</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Your destination"
                    value={oneData.title}
                  />
                  <div className="flex gap-4">
                    <div>
                      <label className="label">From</label>
                      <input
                        type="date"
                        className="input"
                        placeholder="Your destination"
                        value={oneData.title}
                      />
                    </div>
                    <div>
                      <label className="label">To</label>
                      <input
                        type="date"
                        className="input"
                        placeholder="Your destination"
                      />
                    </div>
                  </div>
                  <button className="btn btn-neutral border-none text-black shadow-none bg-[#F9A51A] mt-4">
                    Book Trip
                  </button>
                </fieldset>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
};

export default DetailsLayout;