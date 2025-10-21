import React from "react";
import ModalSructure from "./ModalStructure";

const DeleteModal = ({
  isVisible,
  title = "Are you sure you want to delete?",
  cancelText = "Cancel",
  deleteText = "Delete",
  onCancel,
  onDelete,
}) => {
  return (
    <ModalSructure isVisible={isVisible} onClose={onCancel} modalClassName="max-w-md">
      <div className="text-center px-4">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            onClick={onDelete}
            className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition cursor-pointer"
          >
            {deleteText}
          </button>
        </div>
      </div>
    </ModalSructure>
  );
};

export default DeleteModal;
