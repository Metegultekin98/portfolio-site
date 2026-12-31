import {
  AnimationEvent,
  MouseEvent,
  ReactNode,
  SyntheticEvent,
  useRef,
  useState,
} from "react";
import { IoCloseSharp } from "react-icons/io5";

export interface ModalProps {
  title: string;
  buttonContent: ReactNode;
  children: ReactNode;
  classNames?: {
    button?: string;
    content?: string;
  };
}

export default function Modal({
  title,
  buttonContent,
  children,
  classNames,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isClosing, setIsClosing] = useState(false);

  const openModal = () => dialogRef.current?.showModal();
  const closeModal = () => setIsClosing(true);

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    closeModal();
  };

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  };

  const handleAnimationEnd = (event: AnimationEvent<HTMLDialogElement>) => {
    if (event.animationName === "modal-close") {
      event.currentTarget.close();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        aria-haspopup="dialog"
        className={classNames?.button ?? ""}
      >
        {buttonContent}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title}
        className={`modal ${isClosing ? "closing" : ""}`}
        onCancel={handleCancel}
        onClick={handleClick}
        onClose={() => setIsClosing(false)}
        onAnimationEnd={handleAnimationEnd}
      >
        <div className="modal-panel">
          <div className="modal-header">
            <h3 className="font-arcade text-base uppercase leading-normal md:text-2xl md:leading-normal">
              {title}
            </h3>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="modal-close"
            >
              <IoCloseSharp aria-hidden="true" />
            </button>
          </div>
          <div
            tabIndex={0}
            className={`modal-content ${classNames?.content ?? ""}`}
          >
            {children}
          </div>
          <div className="modal-curtain" aria-hidden="true" />
        </div>
      </dialog>
    </>
  );
}
