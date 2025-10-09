import React, { useEffect, useState } from "react";

const Installed = () => {
  const [sortOrder, setSortOrder] = useState([]);
  const [installedApp, setInstalledApp] = useState([]);
  useEffect(() => {
    const installedList = JSON.parse(localStorage.getItem("installed"));
    if (installedList) {
      setInstalledApp(installedList);
    }
  }, []);
  return (
    <div>
      <div className="flex justify-center flex-col items-center pt-15">
        <h1 className="font-bold text-[3rem]">Your Installed Apps</h1>
        <p className="text-[1.25rem] text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between py-5 items-center px-20">
        <h1 className="text-2xl font-semibold">
          ({installedApp.length}) Apps Found
        </h1>
        <label className=" w-full max-w-xs">
          <select
            className="select select-bordered"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort By Downloads</option>
            <option value="asc">↑ Downloads</option>
            <option value="dsc">↓ Downloads</option>
          </select>
        </label>
      </div>
      <div className="space-y-3">
        {installedApp.map((p) => (
          <div key={p.id} className="card card-side bg-base-100 shadow border">
            <figure>
              <img
                className="w-40 h-28 object-cover"
                src={p.image}
                alt={p.title}
              />
            </figure>
            <div className="card-body">
              <h3 className="card-title">{p.title}</h3>
              <p className="text-base-content/70">
                {p.downloads}
                {p.reviews}
              </p>
            </div>
            <div className="pr-4 flex items-center gap-3">
              <div className="font-semibold">remove Item</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Installed;
