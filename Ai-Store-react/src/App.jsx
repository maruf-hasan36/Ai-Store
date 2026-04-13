import { useState } from "react";
import "./App.css";
import Banner from "./Components/Banner";
import Footer from "./Components/Footer";
import Models from "./Components/Models";
import Navbar from "./Components/Navbar";
import CardSection from "./Components/CardSection";

const ModelsApi = async () => {
  const res = await fetch("/Models.json");
  return res.json();
};

const ModelPromise = ModelsApi();

function App() {
  const [activeTab, setActiveTab] = useState("Models");
  const [getCardData, setGetCardData] = useState([]);

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>

      {/* name of each tab group should be unique */}
      <div className="flex justify-center">
        <div className="tabs tabs-box bg-gray-200 p-1 rounded-full">
          <input
            onClick={() => setActiveTab("Models")}
            type="radio"
            name="my_tabs_1"
            className="tab w-40 rounded-full checked:bg-pink-500 checked:text-white"
            aria-label="Models"
            defaultChecked
          />

          <input
            onClick={() => setActiveTab("Cart")}
            type="radio"
            name="my_tabs_1"
            className="tab w-40 rounded-full checked:bg-pink-500 checked:text-white"
            aria-label="Cart"
          />
        </div>
      </div>
      {activeTab === "Models" && (
        <Models
          setGetCardData={setGetCardData}
          getCardData={getCardData}
          ModelPromise={ModelPromise}
        ></Models>
      )}
      {activeTab === "Cart" && (
        <CardSection
          getCardData={getCardData}
          setGetCardData={setGetCardData}
        ></CardSection>
      )}
      <Footer></Footer>
    </>
  );
}

export default App;
