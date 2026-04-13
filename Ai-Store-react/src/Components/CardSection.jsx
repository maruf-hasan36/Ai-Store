import { BrushCleaning } from "lucide-react";
import React from "react";

const CardSection = ({ getCardData, setGetCardData }) => {
  const TotalPrice = getCardData.reduce((sum, item) => sum + item.price, 0);
  const filteredData = (item) => {
    const updatedData = getCardData.filter((c) => c.id !== item.id);
    setGetCardData(updatedData);
  };
  return (
    <div className="w-9/12 mx-auto p-10 space-y-5 mt-4">
      <h1 className="text-3xl font-bold">Your Cart</h1>
      {getCardData.length === 0 ? (
        <p
          className="flex text-center text-2xl p-5 h-36 border rounded-3xl
        shadow-2xl items-center justify-center border-zinc-800"
        >
          <BrushCleaning></BrushCleaning>
          Cart is empty
        </p>
      ) : (
        <>
          {" "}
          {getCardData.map((item) => (
            <div className="flex items-center gap-2 justify-between border p-4 rounded-2xl">
              <div className="flex gap-3 items-center justify-center">
                <img
                  className="h-20 w-20 object-contain"
                  src={item.image}
                  alt=""
                />
                <h2 className="text-xl font-bold">{item.title}</h2>
              </div>

              <div className="flex gap-2">
                {" "}
                <h1 className="text-3xl font-bold">${item.price}/month</h1>
                <button
                  onClick={() => filteredData(item)}
                  className="btn rounded-full bg-red-800 text-white"
                >
                  X
                </button>
              </div>
            </div>
          ))}
          <div className=" flex justify-between bg-black text-white p-5 mt-5 rounded-lg text-3xl font-bold">
            <div>Total</div>
            <div>$ {TotalPrice}</div>
          </div>
          <button
            onClick={() => setGetCardData([])}
            className="btn w-full mt-5 bg-red-500 text-white text-2xl  rounded-lg"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default CardSection;
