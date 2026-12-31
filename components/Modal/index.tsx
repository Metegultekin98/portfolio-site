import { useState } from "react";

export interface ModalProps {
  content?: string | React.ReactNode;
  classNames?: {
    container?: string;
    animationWrapper?: string;
  };
}

export default function Modal(props: ModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button
        className={`modal-container 
                    relative w-full h-full z-20
                    ${props.classNames?.container}`}
        onClick={() => setIsOpen(true)}
      >
        <div
          className={`modal-animation-wrapper
                      ${isOpen ? "fixed" : "absolute"} 
                      w-full h-full left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-300
                      ${props.classNames?.animationWrapper}`}
        >
          {typeof props.content === "string" ? (
            <p>{props.content}</p>
          ) : (
            props.content
          )}
        </div>
      </button>
      {isOpen && (
        <div
          className={`fixed left-0 top-0 z-10 transition-all duration-300 w-screen h-screen ${isOpen ? "opacity-50" : "opacity-0"}`}
        />
      )}
    </>
  );
}
