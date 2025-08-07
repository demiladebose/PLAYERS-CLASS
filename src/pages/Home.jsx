import React from "react";

const Home = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className="absolute w-full  h-full">
        <video
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          src="hero.mp4"
        ></video>
      </div>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-20 h-full flex p-2 mx-auto flex-col items-center justify-center text-center py-20">
        <h1 className="text-4xl md:text-7xl mb-6">
          Hello there you can shop products here on{""}
          <span className="text-green-600">Routing Class</span>
        </h1>
        <p className="text-lg mb-g max-w-xl">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur,
          voluptatem?
        </p>
        <a href="/players">
          <button className="bg-green-600 px-9 py-4 rounded text-white transition hover:bg-green-700">
            View Players
          </button>
        </a>
      </div>
    </div>
  );
};

export default Home;
