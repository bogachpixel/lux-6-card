import { Brain, Network, TrendingUp, Zap, Users, Eye } from "lucide-react";

const cards = [
  {
    icon: Brain,
    text: "Как мне перестроить мышление для роста?",
  },
  {
    icon: Network,
    text: "Как развиваться в MLM системе?",
  },
  {
    icon: TrendingUp,
    text: "Как усилить продажи без давления?",
  },
  {
    icon: Zap,
    text: "Что мешает мне двигаться быстрее?",
  },
  {
    icon: Users,
    text: "Как стать сильнее как лидер?",
  },
  {
    icon: Eye,
    text: "Разбери мою ситуацию",
  },
];

export function Premium() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-8"
      style={{ background: "#0a0a0a" }}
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
            <button
              key={i}
              style={{
                background: "transparent",
                border: "1px solid rgba(212, 175, 55, 0.45)",
                borderRadius: "14px",
                padding: "20px",
                display: "flex",
                alignItems: "flex-start",
                gap: "14px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.25s ease",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(212, 175, 55, 0.85)";
                el.style.background = "rgba(212, 175, 55, 0.04)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(212, 175, 55, 0.45)";
                el.style.background = "transparent";
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: "38px",
                  height: "38px",
                  borderRadius: "9px",
                  border: "1px solid rgba(212, 175, 55, 0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon
                  size={18}
                  style={{ color: "#d4af37", opacity: 0.85 }}
                />
              </div>
              <span
                style={{
                  fontSize: "13.5px",
                  lineHeight: "1.5",
                  color: "#e8e0cc",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  letterSpacing: "0.01em",
                }}
              >
                {card.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
