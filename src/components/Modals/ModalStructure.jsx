import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import { GrFormClose } from "react-icons/gr";

const ModalSructure = ({ isVisible, children, onClose, modalClassName }) => {
  useEffect(() => {
    document.body.style.overflowY = isVisible ? "hidden" : "scroll";
    return () => {
      document.body.style.overflowY = "scroll";
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return ReactDOM.createPortal(
    <>
      <div
        onClick={onClose}
        className="fixed top-0 bottom-0 left-0 right-0 z-50 bg-black/65"
      />
      <div
        className={`fixed z-99 w-full h-fit max-h-full rounded-xl px-3 py-7 overflow-y-auto bg-white shadow-lg ${modalClassName}`}
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-[2px] text-black transition bg-[#F5F5F5] rounded-[50%] cursor-pointer"
        >
          <GrFormClose size={20} />
        </button>

        <div className="mt-2">{children}</div>
      </div>
    </>,
    document.getElementById("modal-root")
  );
};

export default ModalSructure;
