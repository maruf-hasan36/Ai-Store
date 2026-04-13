import React, { use } from "react";
import ModelCard from "./ModelCard";

const Models = ({ ModelPromise, getCardData, setGetCardData }) => {
  const models = use(ModelPromise);

  return (
    <div className="w-9/12 mx-auto">
      <div className="text-center p-20 ">
        <h1 className="text-4xl font-bold">Choose Your AI Model</h1>
        <p className="text-xl font-semibold">
          One subscription gives you access to all frontier AI models
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-hidden">
        {models.map((Model) => (
          <ModelCard
            key={Model.id}
            Model={Model}
            setGetCardData={setGetCardData}
            getCardData={getCardData}
          ></ModelCard>
        ))}
      </div>
      <h3 className="text-center p-20 font-bold text-xl text-gray-500">
        All models are available under one powerful subscription • Cancel
        anytime
      </h3>
    </div>
  );
};

export default Models;
