import React from "react";
import { useSelector } from "react-redux";
import ResultCard from "../components/ResultCard";

const Saved = () => {
  const likedItems = useSelector((state) => state.liked.likedItems);

  return (
    <div className=" min-h-screen bg-yellow-50">
      <h1 className="text-3xl text-white  font-bold mb-6">
        Saved Collection ({likedItems.length})
      </h1>

      {likedItems.length === 0 ? (
        <p className="text-gray-400 bg-yellow-50">No saved items yet.</p>
      ) : (
        <div className="flex flex-wrap gap-6 ">
          {likedItems.map((item) => (
            <ResultCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Saved;
