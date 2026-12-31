import { useEffect, useState } from "react";
import { IoCloseSharp } from "react-icons/io5";

export interface ModalProps {
  buttonContent?: string | React.ReactNode;
  children?: React.ReactNode;
  classNames?: {
    container?: string;
    animationWrapper?: string;
    contentContainer?: string;
    curtainContainer?: string;
    curtainWrapper?: string;
    leftCurtain?: string;
    rightCurtain?: string;
    header?: string;
    headerLeft?: string;
    headerRight?: string;
  };
}

export default function Modal(props: ModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <div
      className={`modal-container 
                    ${isOpen ? "open" : ""} 
                    relative w-full h-full
                    ${props.classNames?.container || ""}`}
    >
      <div
        className={`modal-content-container 
                        ${isOpen ? "open z-10" : "z-20"} 
                        relative w-full h-full cursor-pointer
                        ${props.classNames?.contentContainer || ""}`}
        onClick={() => setIsOpen(true)}
      >
        {typeof props.buttonContent === "string" ? (
          <p className="text-white">{props.buttonContent}</p>
        ) : (
          props.buttonContent
        )}
      </div>

      <div
        className={`modal-animation-wrapper
                      ${isOpen ? "open" : ""} 
                      w-full h-full transition-all duration-500 
                      ${props.classNames?.animationWrapper || ""}`}
      >
        <div
          className={`modal-content-container 
                        ${isOpen ? "open" : ""} 
                        relative w-full h-full overflow-hidden
                        ${props.classNames?.contentContainer || ""}`}
        >
          <div
            className={`modal-header 
            ${isOpen ? "open" : ""} 
            h-10 w-full text-white flex items-center justify-between relative
            ${isOpen ? "pointer-events-auto" : "pointer-events-none"}
            before:content-[''] before:absolute before:w-16 before:rotate-45 before:h-0.5 before:top-4 before:right-[6.25%] before:bg-[#930075]
            ${props.classNames?.header || ""}`}
          >
            <div
              className={`modal-header-left
              ${isOpen ? "open" : ""}
              w-[87%] h-full border-t-2 border-[#930075]
                ${props.classNames?.headerLeft || ""}
              `}
            />
            {mounted && (
              <button
                className={`modal-header-left
              ${isOpen ? "open" : ""}
              w-[7.65%] h-full border-b-2 border-[#930075]
                ${props.classNames?.headerLeft || ""}
              `}
                onClick={closeModal}
              >
                <IoCloseSharp className="w-9 h-9 ml-[15%]" />
              </button>
            )}
          </div>
          <div
            className={`modal-content-wrapper ${isOpen ? "open" : ""} absolute top-10 left-1/2 -translate-x-1/2 w-[50vw] h-[calc(50vh-2.5rem)] overflow-auto`}
          >
            <div
              className={`modal-content 
                            ${isOpen ? "open" : ""} 
                            w-full h-full p-5 text-white relative
                            ${props.classNames?.contentContainer || ""}`}
            >
              {props.children}
            </div>
          </div>
        </div>
        <div
          className={`modal-curtain-container 
                               ${isOpen ? "open" : ""} 
                               absolute w-full h-full left-0 top-0 transition-all duration-500 pointer-events-none
                               ${isOpen ? "opacity-100" : "opacity-0"}
                               ${props.classNames?.curtainContainer || ""}`}
        >
          <div
            className={`modal-curtain-wrapper 
                              ${isOpen ? "open" : ""} 
                              relative w-full h-full`}
          >
            <div
              className={`modal-left-curtain 
                              ${isOpen ? "open" : ""} 
                              absolute w-1/2 h-full left-0 top-0 bg-[#930075]`}
            />
            <div
              className={`modal-right-curtain 
                              ${isOpen ? "open" : ""} 
                              absolute w-1/2 h-full right-0 top-0 bg-[#930075]`}
            />
          </div>
        </div>
      </div>

      <div
        className={`${isOpen ? "open" : ""} 
                      fixed left-0 top-0 transition-all duration-500 w-screen h-screen bg-black/50
                      ${isOpen ? "opacity-50 pointer-events-auto z-10" : "opacity-0 pointer-events-none z-0"}`}
        onClick={closeModal}
      />
    </div>
  );
}
