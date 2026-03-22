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
        @keyframes shimmer {
          0%   { background-position: -300% center; }
          100% { background-position: 300% center; }
        }

        .q-card {
          position: relative;
          border-radius: 14px;
          padding: 1.5px;
          background: linear-gradient(
            120deg,
            #c8a96e 0%,
            #e8d5a3 20%,
            #b8934a 40%,
            #f5e6b8 55%,
            #c8a96e 70%,
            #e8d5a3 85%,
            #b8934a 100%
          );
          background-size: 300% 100%;
          animation: shimmer 3.5s linear infinite;
          cursor: pointer;
          transition: box-shadow 0.3s ease;
        }

        .q-card:hover {
          box-shadow: 0 4px 24px rgba(184, 147, 74, 0.22);
        }

        .q-card-inner {
          border-radius: 12.5px;
          padding: 18px 16px;
          display: flex;
          align-items: flex-start;
          gap: 13px;
          background: #f5ede0;
          height: 100%;
          width: 100%;
          box-sizing: border-box;
        }

        .q-icon-wrap {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid rgba(184, 147, 74, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(184, 147, 74, 0.08);
        }

        .q-text {
          font-size: 13.5px;
          line-height: 1.5;
          color: #4a3a28;
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          letter-spacing: 0.01em;
          text-align: left;
        }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "14px",
            maxWidth: "780px",
            width: "100%",
          }}
        >
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div key={i} className="q-card">
                <div className="q-card-inner">
                  <div className="q-icon-wrap">
                    <Icon size={17} color="#b8934a" />
                  </div>
                  <span className="q-text">{card.text}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
