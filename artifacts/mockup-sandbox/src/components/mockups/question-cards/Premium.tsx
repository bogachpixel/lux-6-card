import { Brain, Network, TrendingUp, Zap, Users, Eye } from "lucide-react";

const cards = [
  { icon: Brain, text: "Как мне перестроить мышление для роста?" },
  { icon: Network, text: "Как развиваться в MLM системе?" },
  { icon: TrendingUp, text: "Как усилить продажи без давления?" },
  { icon: Zap, text: "Что мешает мне двигаться быстрее?" },
  { icon: Users, text: "Как стать сильнее как лидер?" },
  { icon: Eye, text: "Разбери мою ситуацию" },
];

export function Premium() {
  return (
    <>
      <style>{`
        @keyframes borderSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        .q-wrap {
          position: relative;
          border-radius: 16px;
          padding: 1.5px;
          overflow: hidden;
          cursor: pointer;
        }

        .q-wrap::before {
          content: '';
          position: absolute;
          inset: -60%;
          background: conic-gradient(
            from 0deg,
            transparent 0%,
            transparent 78%,
            #a07848 82%,
            #d4b080 86%,
            #a07848 90%,
            transparent 94%,
            transparent 100%
          );
          animation: borderSpin 9s linear infinite;
          z-index: 0;
        }

        .q-card {
          position: relative;
          z-index: 1;
          border-radius: 14.5px;
          padding: 18px 16px 30px 16px;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          height: 100%;
          box-sizing: border-box;
          background: rgba(252, 246, 237, 0.55);
          backdrop-filter: blur(18px) saturate(140%);
          -webkit-backdrop-filter: blur(18px) saturate(140%);
          box-shadow:
            6px 6px 14px rgba(180, 145, 95, 0.18),
            -4px -4px 10px rgba(255, 255, 255, 0.72),
            inset 0 1px 0 rgba(255, 255, 255, 0.6),
            inset 0 -1px 0 rgba(180, 145, 95, 0.08);
          transition: box-shadow 0.3s ease, background 0.3s ease;
        }

        .q-wrap:hover .q-card {
          background: rgba(252, 246, 237, 0.7);
          box-shadow:
            8px 8px 20px rgba(160, 120, 72, 0.22),
            -5px -5px 14px rgba(255, 255, 255, 0.82),
            inset 0 1px 0 rgba(255, 255, 255, 0.7),
            inset 0 -1px 0 rgba(180, 145, 95, 0.1);
        }

        .q-icon {
          flex-shrink: 0;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background: radial-gradient(
            circle at 35% 35%,
            rgba(255, 255, 255, 0.9) 0%,
            rgba(232, 210, 168, 0.55) 50%,
            rgba(195, 158, 100, 0.35) 100%
          );
          box-shadow:
            3px 3px 8px rgba(160, 120, 72, 0.25),
            -2px -2px 6px rgba(255, 255, 255, 0.85),
            inset 0 1px 2px rgba(255,255,255,0.7),
            inset 0 -1px 2px rgba(160, 120, 72, 0.15);
          border: 1px solid rgba(200, 168, 110, 0.4);
        }

        .q-icon::after {
          content: '';
          position: absolute;
          top: 4px;
          left: 6px;
          width: 12px;
          height: 5px;
          border-radius: 50%;
          background: rgba(255,255,255,0.6);
          filter: blur(2px);
        }

        .q-text {
          font-size: 13.5px;
          line-height: 1.6;
          color: #4a3820;
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          letter-spacing: 0.015em;
          text-align: left;
          padding-top: 2px;
        }

        @keyframes arrowPulse {
          0%   { opacity: 0; transform: translate(0, 2px); }
          30%  { opacity: 0.75; transform: translate(0, 0); }
          60%  { opacity: 0.75; transform: translate(0, 0); }
          100% { opacity: 0; transform: translate(0, 2px); }
        }

        .q-arrow {
          position: absolute;
          bottom: 11px;
          right: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: arrowPulse 2.8s ease-in-out infinite;
        }

        .q-wrap:nth-child(2) .q-arrow { animation-delay: 0.4s; }
        .q-wrap:nth-child(3) .q-arrow { animation-delay: 0.8s; }
        .q-wrap:nth-child(4) .q-arrow { animation-delay: 1.2s; }
        .q-wrap:nth-child(5) .q-arrow { animation-delay: 1.6s; }
        .q-wrap:nth-child(6) .q-arrow { animation-delay: 2.0s; }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px",
          background:
            "radial-gradient(ellipse at 30% 40%, #f0e4cc 0%, #f8f2e8 40%, #ede3d4 70%, #f5edd9 100%)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            maxWidth: "780px",
            width: "100%",
          }}
        >
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div key={i} className="q-wrap">
                <div className="q-card">
                  <div className="q-icon">
                    <Icon
                      size={18}
                      style={{
                        color: "#8a6030",
                        filter: "drop-shadow(0 1px 1px rgba(255,255,255,0.5))",
                      }}
                    />
                  </div>
                  <span className="q-text">{card.text}</span>
                  <div className="q-arrow">
                    <svg
                      width="36"
                      height="14"
                      viewBox="0 0 36 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient id={`ag${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#c4a060" stopOpacity="0.3" />
                          <stop offset="55%" stopColor="#d4b878" />
                          <stop offset="100%" stopColor="#a07848" />
                        </linearGradient>
                      </defs>
                      <line
                        x1="1" y1="7" x2="29" y2="7"
                        stroke={`url(#ag${i})`}
                        strokeWidth="1"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 22 3 L 30 7 L 22 11"
                        fill="none"
                        stroke={`url(#ag${i})`}
                        strokeWidth="1.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
