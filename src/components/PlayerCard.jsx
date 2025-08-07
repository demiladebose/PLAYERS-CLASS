import React from "react";
import { Link } from "react-router-dom";

const PlayerCard = ({ player }) => {
  return (
    <Link to={`/player/${player.id}`}>
      <div className="">
        <img
          className="w-full rounded h-96 hover:scale-105 transition object-contain"
          src={player.image}
          alt=""
        />
        <h1 className="text-xl font-medium mt-4">{player.name}</h1>
        <h1 className="text-green-600 font-semibold">{player.club}</h1>
        <h1 className="truncate text-xs text-gray-600">{player.overview}</h1>
      </div>
    </Link>
  );
};

export default PlayerCard;
