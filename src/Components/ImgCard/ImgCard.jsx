import React from "react";

const ImgCard = ({ singlePicInfo, onClick }) => {
//   console.log(singlePicInfo);
  return (
    <div
      onClick={onClick}
      style={{
        backgroundImage: `url(/images/${singlePicInfo.image})`,
      }}
      className={`relative cursor-pointer border-4 border-amber-400  w-60 h-96 bg-no-repeat bg-cover rounded-2xl`}
    >
      <span className="text-4xl text-white absolute bottom-4 left-7">
        {singlePicInfo.title}
      </span>
    </div>
  );
};

export default ImgCard;
