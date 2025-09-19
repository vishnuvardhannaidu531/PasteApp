import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import React from "react"; 

const initialState = {
  pastes: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : [],
};

export const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));

      toast.custom(() =>
        React.createElement(
          "div",
          { className: "bg-green-500 text-white px-4 py-2 rounded shadow" },
          "Paste Created Successfully 🎉"
        )
      );
    },

    updateToPastes: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item) => item._id === paste._id);

      if (index >= 0) {
        state.pastes[index] = paste;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));

        toast.custom(() =>
          React.createElement(
            "div",
            { className: "bg-yellow-500 text-white px-4 py-2 rounded shadow" },
            "Paste Updated Successfully ✏️"
          )
        );
      }
    },

    resetAllPastes: (state) => {
      state.pastes = [];
      localStorage.removeItem("pastes");

      toast.custom(() =>
        React.createElement(
          "div",
          { className: "bg-red-500 text-white px-4 py-2 rounded shadow" },
          "All Pastes Cleared ❌"
        )
      );
    },

    removeFromPastes: (state, action) => {
      const pasteId = action.payload;
      const index = state.pastes.findIndex((item) => item._id === pasteId);
      if (index >= 0) {
        state.pastes.splice(index, 1);
        localStorage.setItem("pastes", JSON.stringify(state.pastes));

        toast.custom(() =>
          React.createElement(
            "div",
            { className: "bg-red-400 text-white px-4 py-2 rounded shadow" },
            "Paste Deleted 🗑️"
          )
        );
      }
    },
  },
});

export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } =
  pasteSlice.actions;

export default pasteSlice.reducer;
