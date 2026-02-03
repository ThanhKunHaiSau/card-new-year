import { useState } from "react";
import "./App.css";

const wishes = [
  {
    title: "Chúc Mừng Năm Mới!",
    content:
      "Chúc bạn một năm mới an khang thịnh vượng, tràn đầy sức khỏe, niềm vui và những khởi đầu rực rỡ.",
    footer: "Vạn sự như ý – Tấn tài tấn lộc!",
    hasImage: false,
  },
  {
    title: "Lì Xì Phát Tài!",
    content:
      "Năm mới, may mắn và tài lộc sẽ ập đến với bạn. Chúc bạn kinh doanh phát đạt, công việc thăng tiến.",
    footer: "Xuân Phương Tứ Phát - Phát Tài Phát Lộc!",
    hasImage: false,
  },
  {
    title: "Yêu Thương & Hạnh Phúc",
    content:
      "Chúc bạn một năm mới tươi đẹp, hạnh phúc bên gia đình, yêu thương vô tận và những nụ cười thật tươi.",
    footer: "Gia đình hòa thuận là lộc lớn nhất!",
    hasImage: false,
  },
  {
    title: "Sức Khỏe & Sống Lâu",
    content:
      "Chúc bạn luôn tràn đầy năng lượng, sức khỏe dồi dào, nụ cười rạng rỡ suốt năm dài.",
    footer: "Sức khỏe là của cải quý nhất!",
    hasImage: false,
  },
  {
    title: "Linh Vật Năm Ngựa",
    content:
      "Năm Ngựa mang đến sự năng động, tự do và thành công! Con ngựa biểu tượng cho sự phi nước đại, công danh rực rỡ và một tương lai rạng rỡ.",
    footer: "May mắn năm Ngựa - Phó Mã Phát Tài!",
    hasImage: true,
  },
];

export default function App() {
  const [selectedWish, setSelectedWish] = useState<number | null>(null);

  const openWish = (index: number) => {
    setSelectedWish(index);
  };

  const closeWish = () => {
    setSelectedWish(null);
  };

  return (
    <main className="page">
      <div className="glow" aria-hidden="true" />
      <div className="glow glow--secondary" aria-hidden="true" />

      {/* Falling coins animation */}
      <div className="coins" aria-hidden="true">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="coin"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>

      {/* Main greeting card - Decorative header */}
      <div className="card card--header">
        <div className="horse-mascot-corner" aria-hidden="true">
          <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
            {/* Cute horse head */}
            <g transform="translate(60, 35)">
              {/* Head */}
              <circle cx="0" cy="0" r="20" fill="#f4a460" />
              {/* Snout/Muzzle */}
              <ellipse cx="0" cy="8" rx="14" ry="12" fill="#ffd699" />
              {/* Ears */}
              <ellipse cx="-12" cy="-18" rx="6" ry="12" fill="#f4a460" />
              <ellipse cx="12" cy="-18" rx="6" ry="12" fill="#f4a460" />
              <ellipse cx="-12" cy="-16" rx="3" ry="8" fill="#ffc4a0" />
              <ellipse cx="12" cy="-16" rx="3" ry="8" fill="#ffc4a0" />

              {/* Big cute eyes */}
              <circle cx="-8" cy="-4" r="4.5" fill="#000" />
              <circle cx="8" cy="-4" r="4.5" fill="#000" />
              <circle cx="-6" cy="-6" r="2" fill="#fff" />
              <circle cx="10" cy="-6" r="2" fill="#fff" />

              {/* Blush */}
              <circle cx="-16" cy="4" r="3" fill="#ffb6c1" opacity="0.6" />
              <circle cx="16" cy="4" r="3" fill="#ffb6c1" opacity="0.6" />

              {/* Nose */}
              <ellipse cx="0" cy="12" rx="3" ry="2.5" fill="#d4a574" />

              {/* Mane - Fluffy */}
              <path
                d="M -15 -22 Q -18 -28 -12 -32 Q -8 -34 -5 -28"
                fill="#8b4513"
              />
              <path d="M -2 -33 Q 0 -36 4 -33" fill="#8b4513" />
              <path
                d="M 8 -31 Q 12 -35 18 -30 Q 20 -26 16 -22"
                fill="#8b4513"
              />

              {/* Mouth - Cute smile */}
              <path
                d="M -4 15 Q 0 17 4 15"
                stroke="#d4a574"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
              />
            </g>

            {/* Neck and body (small preview) */}
            <g transform="translate(60, 75)">
              <ellipse cx="0" cy="0" rx="16" ry="18" fill="#daa520" />
              {/* Front legs */}
              <rect
                x="-10"
                y="12"
                width="5"
                height="12"
                fill="#8b7355"
                rx="2"
              />
              <rect x="5" y="12" width="5" height="12" fill="#8b7355" rx="2" />
            </g>
          </svg>
        </div>
        <div className="card__front">
          <p className="card__title">Thiệp Năm Mới 2026</p>
          <p className="card__subtitle">Chọn lì xì để nhận lời chúc</p>
        </div>
      </div>

      {/* Envelope grid - Always visible */}
      <div className="envelopes-grid">
        {wishes.map((wish, index) => (
          <div
            key={index}
            className="envelope-card"
            onClick={() => openWish(index)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openWish(index);
              }
            }}
          >
            <div className="envelope-wrapper">
              <div className="envelope-top"></div>
              <div className="envelope-bottom"></div>
            </div>
            <span className="envelope-number">{index + 1}</span>
          </div>
        ))}
      </div>

      {/* Wish modal */}
      {selectedWish !== null && (
        <div className="wish-modal-overlay" onClick={closeWish}>
          <div className="wish-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={closeWish}
              aria-label="Close"
            >
              ✕
            </button>
            <div className="wish-content">
              <h2>{wishes[selectedWish].title}</h2>
              <p className="wish-text">{wishes[selectedWish].content}</p>
              {wishes[selectedWish].hasImage && (
                <div className="money-image" aria-hidden="true">
                  <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
                    {/* Main note */}
                    <rect
                      x="20"
                      y="20"
                      width="160"
                      height="80"
                      fill="#00a84d"
                      strokeWidth="2"
                      stroke="#006b2f"
                      rx="4"
                    />
                    {/* Corners design */}
                    <rect
                      x="25"
                      y="25"
                      width="10"
                      height="10"
                      fill="none"
                      stroke="#f4e4c1"
                      strokeWidth="1"
                    />
                    <rect
                      x="165"
                      y="25"
                      width="10"
                      height="10"
                      fill="none"
                      stroke="#f4e4c1"
                      strokeWidth="1"
                    />
                    <rect
                      x="25"
                      y="85"
                      width="10"
                      height="10"
                      fill="none"
                      stroke="#f4e4c1"
                      strokeWidth="1"
                    />
                    <rect
                      x="165"
                      y="85"
                      width="10"
                      height="10"
                      fill="none"
                      stroke="#f4e4c1"
                      strokeWidth="1"
                    />
                    {/* Center design - Number */}
                    <text
                      x="100"
                      y="75"
                      fontSize="48"
                      fontWeight="bold"
                      fill="#f4e4c1"
                      textAnchor="middle"
                      fontFamily="serif"
                    >
                      500
                    </text>
                    <text
                      x="100"
                      y="95"
                      fontSize="14"
                      fill="#f4e4c1"
                      textAnchor="middle"
                      fontFamily="serif"
                    >
                      Nghìn
                    </text>
                    {/* Decorative elements */}
                    <circle
                      cx="50"
                      cy="50"
                      r="8"
                      fill="none"
                      stroke="#f4e4c1"
                      strokeWidth="1"
                    />
                    <circle
                      cx="150"
                      cy="50"
                      r="8"
                      fill="none"
                      stroke="#f4e4c1"
                      strokeWidth="1"
                    />
                    <circle
                      cx="50"
                      cy="70"
                      r="8"
                      fill="none"
                      stroke="#f4e4c1"
                      strokeWidth="1"
                    />
                    <circle
                      cx="150"
                      cy="70"
                      r="8"
                      fill="none"
                      stroke="#f4e4c1"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              )}
              <p className="wish-footer">{wishes[selectedWish].footer}</p>
            </div>
            <div className="modal-counter">
              Lì xì {selectedWish + 1}/{wishes.length}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
