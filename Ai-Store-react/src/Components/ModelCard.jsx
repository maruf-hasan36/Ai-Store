import React from "react";
import { useState } from "react";

const ModelCard = ({ Model, getCardData, setGetCardData }) => {
  const [isSubscribe, setIsSubscribe] = useState(false);
  const HandleCard = () => {
    setIsSubscribe(true);
    setGetCardData([...getCardData, Model]);
  };
  return (
    <div
      className="border shadow-lg border-zinc-200 rounded-xl overflow-hidden"
      key={Model.id}
    >
      <div className="bg-zinc-300 relative h-56 flex justify-center items-center p-5 overflow-hidden rounded-lg">
        <h1 className="absolute bg-red-600 rounded-2xl py-1 px-2 w-30 text-center font-bold text-white top-7 right-9">
          {Model.status}
        </h1>
        <img src={Model.image} alt="" className="h-40 w-40 object-contain" />
      </div>
      <div className="p-3 space-y-3">
        <h1 className="text-2xl font-bold">{Model.title}</h1>
        <p className="text-gray-600 font-semibold">{Model.description}</p>
        <h3 className="">
          <span className="text-2xl font-bold">${Model.price} </span>
          /month
        </h3>
        <button
          onClick={HandleCard}
          className="bg-red-600 w-full text-center hover:bg-red-500 transition-all px-6 py-4 rounded-2xl font-semibold text-lg shadow-xl shadow-red-500/3 gap-3 group text-white"
        >
          {isSubscribe === true ? "Subscribed" : "Subscribe Now"}
        </button>
      </div>
    </div>
  );
};

export default ModelCard;
