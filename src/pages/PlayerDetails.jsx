import React from "react";
import { useParams } from "react-router-dom";
import { players } from "../data/players";
import Navbar from "../components/Navbar";

const PlayerDetails = () => {
  const { id } = useParams();
  const player = players.find((p) => p.id === id);
  <Navbar />;
  return (
    <div className="p-5 h-screen flex justify-center items-center flex-col">
      <img
        src={player.image}
        className="pb-4 bg-gray-950 max-w-sm rounded-xl"
        alt=""
      />
      <h1 className="text-2xl font-bold">{player.name}</h1>
      <h1>{player.nationality}</h1>
      <h1 className="text-green-700 text-xl font-bold">{player.club}</h1>
      <h1>{player.nationality}</h1>
    </div>
  );
};

export default PlayerDetails;
