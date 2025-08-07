import React from "react";
import Navbar from "../components/Navbar";
import PlayerCard from "../components/PlayerCard";
import { players } from "../data/players";

const Players = () => {
  return (
    <div className="">
      <Navbar />
      <div className="mx-auto max-w-6xl p-4">
        <h1 className="text-4xl">These are our players</h1>
        <h1>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nihil
          tempora itaque earum eum porro placeat, sunt alias asperiores
          cupiditate et?
        </h1>
        <div className="grid grid-cols-1 mt-4 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {players.map((player) => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Players;
