import { useState } from "react";
import "./App.css";

export default function App() {
  const [open, setOpen] = useState(false);

  const handleToggle = () => setOpen((v) => !v);

  const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleToggle();
    }
  };

  return (
    <main className="page">
      <div className="glow" aria-hidden="true" />

      <div
        className={`card ${open ? "card--open" : ""}`}
        role="button"
        tabIndex={0}
        aria-pressed={open}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
      >
        <div className="card__front">
          <p className="card__title">Thiệp Năm Mới 2026</p>
          <p className="card__subtitle">Nhấn để mở lời chúc</p>
          <div className="card__sparkles" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="card__message" aria-live="polite">
          <h1>Chúc Mừng Năm Mới!</h1>
          <p>
            Chúc bạn một năm mới an khang thịnh vượng, tràn đầy sức khỏe, niềm
            vui và những khởi đầu rực rỡ.
          </p>
          <p>Vạn sự như ý – Tấn tài tấn lộc!</p>
        </div>
      </div>

      <p className="hint">Bạn có thể bấm lại để đóng thiệp.</p>
    </main>
  );
}
