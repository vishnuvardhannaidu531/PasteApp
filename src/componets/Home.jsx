import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";   // ✅ import this
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams,setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();

  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      // Update
      dispatch(updateToPastes(paste));
      
    } else {
      // Create
      dispatch(addToPastes(paste));
    }
    //After creation or updation
    setTitle("");setValue("");
    setSearchParams({});
  }

  return (
    <div>
      <input
        className="p-2 rounded-sm bg-blue-200 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full mt-4"
        type="text"
        placeholder="enter title here"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        className="p-2 rounded-sm bg-blue-200 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full mt-4"
        onClick={createPaste}
      >
        {pasteId ? "Update Paste" : "Create My Paste"}
      </button>
      <div>
        <textarea
          className="p-2 rounded-sm bg-blue-200 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full mt-4"
          value={value}
          placeholder="enter the content"
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  );
};

export default Home;
