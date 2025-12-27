import React, { use, useState } from "react";
import ImgCard from "../ImgCard/ImgCard";
import { NavLink } from "react-router";
import { FaArrowRightLong } from "react-icons/fa6";

const newsPromise = fetch("/placeData.json").then((res) => res.json());
console.log(newsPromise);

const ContentBox = () => {
  const data = use(newsPromise);
  console.log(data);
  const [place, setPlace] = useState(null);
  return (
    <div className="flex flex-row-reverse justify-around items-center mt-28">
      <div className="flex justify-around items-center gap-8">
        {data.map((singlePicInfo) => (
          // <NavLink to={`/detail/${singlePicInfo.id}`}>
          <ImgCard
            onClick={() => setPlace(singlePicInfo)}
            key={singlePicInfo.id}
            singlePicInfo={singlePicInfo}
          ></ImgCard>
          // </NavLink>
        ))}
      </div>
      <div>
        {place ? (
          <div className="max-w-md space-y-5">
            <h1 className="text-5xl text-white">{place.title}</h1>
            <p className="text-white text-[16px]">{place.preview}</p>
            <NavLink to={`/detail/${place.id}`} className="bg-[#F9A51A] items-center py-3 px-8 btn border-none shadow-none">
              <span>Booking</span>
              <FaArrowRightLong />
            </NavLink>
          </div>
        ) : (
          <div className="max-w-md space-y-5">
            <h1 className="text-5xl text-white">Select a place</h1>
            <p className="text-white text-[16px]">
              Explore the most beautiful destinations, discover hidden gems, and
              plan your perfect journey with detailed guides and travel
              inspiration.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentBox;
