interface ModalProps {
  message: string;
  onRestart: () => void;
  onHome: () => void;
}

export function Modal({ message, onRestart, onHome }: ModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <p className="modal__message">{message}</p>
        <div className="modal__actions">
          <button className="modal__btn modal__btn--restart" onClick={onRestart}>
            再来一局
          </button>
          <button className="modal__btn modal__btn--home" onClick={onHome}>
            返回首页
          </button>
        </div>
      </div>
    </div>
  );
}
