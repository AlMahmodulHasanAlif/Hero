import React, { useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa";
import NoApp from "./NoApp";
import toast, { Toaster } from "react-hot-toast";

const Installed = () => {
  const [sortOrder, setSortOrder] = useState("");
  const [installedApp, setInstalledApp] = useState([]);

  useEffect(() => {
    const installedList = JSON.parse(localStorage.getItem("installed"));
    if (installedList) {
      setInstalledApp(installedList);
    }
  }, []);

  const sortedItem = () => {
    const parseDownloads = (value) => {
      const lower = value.toLowerCase();

      if (lower.includes("k")) {
        return parseFloat(lower.split("k").join("")) * 1000;
      } else if (lower.includes("m")) {
        return parseFloat(lower.split("m").join("")) * 1000000;
      } else {
        return parseFloat(lower);
      }
    };

    if (sortOrder === "dsc") {
      return [...installedApp].sort(
        (a, b) => parseDownloads(a.downloads) - parseDownloads(b.downloads)
      );
    } else if (sortOrder === "asc") {
      return [...installedApp].sort(
        (a, b) => parseDownloads(b.downloads) - parseDownloads(a.downloads)
      );
    } else {
      return installedApp;
    }
  };

  const handleUninstall = (id) => {
    const existingList = JSON.parse(localStorage.getItem("installed"));
    let updateList = existingList.filter((p) => p.id !== id);
    localStorage.setItem("installed", JSON.stringify(updateList));
    setTimeout(() => {
      setInstalledApp(updateList);
    }, 1000);
  };
  if (installedApp.length < 1) {
    return (
      <div className="text-center bg-gray-100">
        <NoApp />
        <p className="pb-10 font-semibold text-3xl">No Installed app found</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 px-20">
      <Toaster />
      <div className="flex justify-center flex-col items-center py-10">
        <h1 className="font-bold text-[3rem]">Your Installed Apps</h1>
        <p className="text-[1.25rem] text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between py-5 items-center">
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

      <div className="space-y-3 pb-15">
        {sortedItem().map((p) => (
          <div key={p.id} className="card card-side bg-base-100 shadow ">
            <img
              className="scale-70 w-30 rounded-2xl"
              src={p.image}
              alt={p.title}
            />

            <div className=" w-full pt-6">
              <div className="flex justify-between items-center pt-2">
                <div>
                  <h3 className="card-title">{p.title}</h3>
                  <div className="flex flex-col md:flex-row items-center ">
                    <div className="md:ml-1 flex md:flex-row gap-1 items-center text-[#00D390] m-[-5px]">
                      <FaDownload />
                      <p>{p.downloads}</p>
                    </div>
                    <p className="text-yellow-400 md:ml-3  ">
                      ⭐ {p.ratingAvg}
                    </p>
                  </div>
                </div>
                <div className="mr-5">
                  {" "}
                  <button
                    onClick={() => {
                      handleUninstall(p.id);
                      toast(`${p.title} Uninstalled`);
                    }}
                    className="btn mb-[-5px] bg-[#00D390] text-white"
                  >
                    Uninstall
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Installed;
