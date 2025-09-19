import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes, updateToPastes } from "../redux/pasteSlice"; // 👈 add update for edit
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [editingPaste, setEditingPaste] = useState(null); // 👈 state for editing
  const [editContent, setEditContent] = useState("");

  // Filter search
  const filteredData = pastes.filter((paste) =>
    paste.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Delete
  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
    toast.success("Deleted successfully 🗑️");
  }

  // Copy
  function handleCopy(text) {
    navigator.clipboard.writeText(text).then(() => {
      toast.success("Copied to clipboard 📋");
    });
  }

  // Edit
  function handleEdit(paste) {
    setEditingPaste(paste._id);
    setEditContent(paste.content);
  }

  function saveEdit(pasteId) {
    dispatch(updateToPastes({ id: pasteId, content: editContent })); // update redux
    setEditingPaste(null);
    setEditContent("");
    toast.success("Updated successfully ✏️");
  }

  // View (navigate to a new page with pasteId as query param)
  function handleView(pasteId) {
    navigate(`/view?pasteId=${pasteId}`);
  }

  // Share (copy link to clipboard)
  function handleShare(pasteId) {
    const link = `${window.location.origin}/view?pasteId=${pasteId}`;
    navigator.clipboard.writeText(link).then(() => {
      toast.success("Share link copied 🔗");
    });
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Search box */}
      <input
        type="text"
        placeholder="🔍 Search paste by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border border-gray-300 p-3 rounded-lg mb-6 w-full shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
      />

      <div className="flex flex-col gap-6">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => {
            return (
              <div
                key={paste._id}
                className="border rounded-xl p-4 shadow-md bg-white hover:shadow-lg transition"
              >
                <div className="text-lg font-semibold text-gray-800 mb-2">
                  {paste.title}
                </div>

                {/* If editing */}
                {editingPaste === paste._id ? (
                  <div>
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="w-full border p-2 rounded-lg"
                    />
                    <div className="flex gap-3 mt-3">
                      <button
                        onClick={() => saveEdit(paste._id)}
                        className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingPaste(null)}
                        className="px-4 py-2 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-600"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-gray-600 mb-3">{paste.content}</div>
                )}

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3 justify-center mt-3">
                  <button
                    onClick={() => handleEdit(paste)}
                    className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow hover:bg-yellow-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleView(paste._id)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleDelete(paste._id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleCopy(paste.content)}
                    className="px-4 py-2 bg-purple-500 text-white rounded-lg shadow hover:bg-purple-600 transition"
                  >
                    Copy
                  </button>
                  <button
                    onClick={() => handleShare(paste._id)}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
                  >
                    Share
                  </button>
                </div>

                <div className="text-sm text-gray-400 mt-3 text-right">
                  {paste.createdAt}
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 text-center">No pastes found ❌</p>
        )}
      </div>
    </div>
  );
};

export default Paste;
