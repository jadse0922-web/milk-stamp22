import { useState, useEffect } from "react";

const CHILDREN = [
  "고민호", "김루아", "김리안", "김민재", "김 훈",
  "박하온", "변이서", "복지안", "이다나", "이도하",
  "이로이", "이시언", "이아린", "이아현", "이지호",
  "조승우", "함지서"
];

const STAMPS_PER_PAGE = 30;
const MAX_PAGES = 5;
const MAX_STAMPS = STAMPS_PER_PAGE * MAX_PAGES;
const STORAGE_KEY = "milk-stamp-data-v2";

const initialData = () => {
  const data = {};
  CHILDREN.forEach(name => { data[name] = 0; });
  return data;
};

function BgDecos() {
  const items = ["🌸","⭐","🌈","💧","🌿","🐄","☁️","🌻","🍀","💖","🌙","✨"];
  return (
    <>
      {items.map((emoji, i) => (
        <div key={i} style={{
          position: "fixed",
          left: `${[5,15,25,35,45,55,65,75,85,10,50,90][i]}%`,
          top: `${[8,20,5,30,15,25,10,18,6,35,28,12][i]}%`,
          fontSize: `${[16,14,18,13,15,17,14,16,13,15,14,18][i]}px`,
          opacity: 0.25,
          animation: `floatDeco${i%3} ${3+i*0.4}s ease-in-out infinite`,
          pointerEvents: "none", zIndex: 0,
        }}>{emoji}</div>
      ))}
    </>
  );
}

function MilkStamp({ filled, animate }) {
  return (
    <div style={{
      width: 36, height: 44,
      display: "flex", alignItems: "center", justifyContent: "center",
      animation: animate ? "stampIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both" : "none",
      filter: filled ? "drop-shadow(0 2px 6px rgba(100,200,255,0.5))" : "none",
    }}>
      <svg viewBox="0 0 40 52" width="36" height="44" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="18" width="30" height="30" rx="6"
          fill={filled ? "#e8f7ff" : "#f5f5f5"}
          stroke={filled ? "#7ecef4" : "#ddd"} strokeWidth="2"/>
        <polygon points="5,18 20,6 35,18"
          fill={filled ? "#c2e9fb" : "#ebebeb"}
          stroke={filled ? "#7ecef4" : "#ddd"} strokeWidth="2"/>
        <rect x="9" y="22" width="22" height="18" rx="4"
          fill={filled ? "#ffffff" : "#efefef"} opacity="0.8"/>
        {filled && (
          <text x="20" y="34" textAnchor="middle" fontSize="7" fontWeight="bold"
            fill="#7ecef4" fontFamily="Arial Rounded MT Bold, Arial">우유</text>
        )}
        <circle cx="20" cy="10" r="3" fill={filled ? "#a8dff7" : "#ddd"}/>
        {filled && <circle cx="20" cy="10" r="1.5" fill="#7ecef4"/>}
      </svg>
    </div>
  );
}

function BigMilkCarton({ page }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      animation: "bigCartonAppear 0.8s cubic-bezier(0.34,1.56,0.64,1) both",
    }}>
      <div style={{ fontSize: 12, fontWeight: "bold", color: "#7ecef4", marginBottom: 4 }}>
        🎀 {page}번째!
      </div>
      <svg viewBox="0 0 80 110" width="68" height="94">
        <rect x="8" y="38" width="64" height="64" rx="10"
          fill="#e8f7ff" stroke="#7ecef4" strokeWidth="3"/>
        <polygon points="8,38 40,10 72,38"
          fill="#c2e9fb" stroke="#7ecef4" strokeWidth="3"/>
        <rect x="16" y="48" width="48" height="38" rx="6"
          fill="white" opacity="0.85"/>
        <text x="40" y="68" textAnchor="middle" fontSize="11" fontWeight="bold"
          fill="#7ecef4" fontFamily="Arial Rounded MT Bold, Arial">우유</text>
        <text x="40" y="82" textAnchor="middle" fontSize="8"
          fill="#a8dff7" fontFamily="Arial Rounded MT Bold, Arial">MILK</text>
        <circle cx="40" cy="19" r="6" fill="#c2e9fb" stroke="#7ecef4" strokeWidth="2"/>
        <circle cx="40" cy="19" r="3" fill="#7ecef4"/>
        <circle cx="22" cy="56" r="3" fill="#ddf1fc" opacity="0.7"/>
        <circle cx="58" cy="56" r="3" fill="#ddf1fc" opacity="0.7"/>
      </svg>
    </div>
  );
}

function StampBook({ name, stamps, onAdd, onUndo, onBack }) {
  const [newCount, setNewCount] = useState(1);
  const [animIdx, setAnimIdx] = useState(-1);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showUndoConfirm, setShowUndoConfirm] = useState(false);

  const completedPages = Math.floor(stamps / STAMPS_PER_PAGE);
  const currentPageStamps = stamps % STAMPS_PER_PAGE;
  const currentPage = Math.min(completedPages + 1, MAX_PAGES);
  const isFull = stamps >= MAX_STAMPS;

  const handleAdd = () => {
    if (isFull) return;
    const addCount = Math.min(newCount, MAX_STAMPS - stamps);
    const prevStamps = stamps;
    const nextStamps = prevStamps + addCount;
    const newPageStamps = nextStamps % STAMPS_PER_PAGE;
    setAnimIdx(newPageStamps === 0 ? STAMPS_PER_PAGE - 1 : newPageStamps - 1);
    onAdd(addCount);
    const prevCompleted = Math.floor(prevStamps / STAMPS_PER_PAGE);
    const nextCompleted = Math.floor(nextStamps / STAMPS_PER_PAGE);
    if (nextCompleted > prevCompleted) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
    setTimeout(() => setAnimIdx(-1), 600);
  };

  const handleUndo = () => {
    onUndo(newCount);
    setShowUndoConfirm(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #fff0f7 0%, #f0f4ff 50%, #f0fff4 100%)",
      paddingBottom: 40,
      fontFamily: "'Gaegu', 'Nanum Gothic', cursive",
      position: "relative", overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&family=Nanum+Gothic:wght@400;700;800&display=swap');
        @keyframes stampIn { 0%{transform:scale(0) rotate(-20deg);opacity:0} 100%{transform:scale(1) rotate(0deg);opacity:1} }
        @keyframes bigCartonAppear { 0%{transform:scale(0) rotate(-10deg);opacity:0} 100%{transform:scale(1) rotate(0deg);opacity:1} }
        @keyframes celebrate { 0%,100%{transform:scale(1) rotate(-1deg)} 50%{transform:scale(1.05) rotate(1deg)} }
        @keyframes floatDeco0 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-10px) rotate(5deg)} }
        @keyframes floatDeco1 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-14px) rotate(-5deg)} }
        @keyframes floatDeco2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes floatIcon { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-6px) scale(1.08)} }
        @keyframes fadeIn { 0%{opacity:0;transform:scale(0.9)} 100%{opacity:1;transform:scale(1)} }
        .add-btn:active { transform: scale(0.93) !important; }
        .undo-btn:active { transform: scale(0.93) !important; }
        .cnt-btn:active { transform: scale(0.88) !important; }
      `}</style>

      <BgDecos />

      {/* 취소 확인 모달 */}
      {showUndoConfirm && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 100,
          background: "rgba(0,0,0,0.35)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "0 24px",
        }}>
          <div style={{
            background: "white", borderRadius: 24, padding: "28px 24px",
            textAlign: "center", width: "100%", maxWidth: 320,
            animation: "fadeIn 0.2s ease both",
            boxShadow: "0 12px 40px rgba(0,0,0,0.2)"
          }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>🔄</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#555", marginBottom: 6 }}>
              스탬프를 취소할까요?
            </div>
            <div style={{ fontSize: 14, color: "#aaa", marginBottom: 20,
              fontFamily: "'Nanum Gothic', sans-serif" }}>
              {newCount}개를 되돌려요
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setShowUndoConfirm(false)} style={{
                flex: 1, padding: "13px", borderRadius: 14,
                border: "2px solid #eee", background: "#f8f8f8",
                fontSize: 15, fontWeight: 700, color: "#aaa",
                cursor: "pointer", fontFamily: "inherit"
              }}>아니요</button>
              <button onClick={handleUndo} style={{
                flex: 1, padding: "13px", borderRadius: 14,
                border: "none", background: "linear-gradient(135deg, #ffb3c8, #ffd6a5)",
                fontSize: 15, fontWeight: 700, color: "white",
                cursor: "pointer", fontFamily: "inherit",
                boxShadow: "0 4px 12px rgba(255,180,200,0.4)"
              }}>취소할게요</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #ffb3c8, #ffd6a5, #b5ead7)",
        padding: "18px 20px 14px",
        display: "flex", alignItems: "center", gap: 12,
        boxShadow: "0 4px 16px rgba(255,180,200,0.4)",
        position: "relative", zIndex: 1,
      }}>
        <button onClick={onBack} style={{
          background: "rgba(255,255,255,0.85)", border: "none", borderRadius: 24,
          padding: "7px 16px", fontSize: 14, cursor: "pointer",
          color: "#7ecef4", fontWeight: "bold", fontFamily: "inherit",
        }}>← 뒤로</button>
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: "white",
            textShadow: "0 2px 8px rgba(255,100,140,0.3)" }}>
            🥛 {name}의 우유팩
          </div>
        </div>
        <div style={{ width: 60 }} />
      </div>

      <div style={{ padding: "18px 16px 0", position: "relative", zIndex: 1 }}>

        {/* Stats */}
        <div style={{
          background: "rgba(255,255,255,0.88)", borderRadius: 20, padding: "14px 20px",
          display: "flex", justifyContent: "space-around", alignItems: "center",
          boxShadow: "0 4px 16px rgba(126,206,244,0.2)", marginBottom: 18,
          border: "2px solid #c2e9fb"
        }}>
          {[
            { val: stamps, label: "총 스탬프", color: "#7ecef4" },
            { val: completedPages, label: "완성 우유팩", color: "#a8dff7" },
            { val: isFull ? "완료!" : `${currentPage}/5`, label: "현재 페이지", color: "#ffd166" },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: item.color }}>{item.val}</div>
              <div style={{ fontSize: 10, color: "#bbb", marginTop: 2,
                fontFamily: "'Nanum Gothic', sans-serif" }}>{item.label}</div>
            </div>
          ))}
        </div>

        {/* Celebration */}
        {showCelebration && (
          <div style={{
            background: "linear-gradient(135deg, #fff0f5, #fff9db)",
            border: "2.5px dashed #ffb3c8", borderRadius: 20, padding: "18px",
            textAlign: "center", marginBottom: 18,
            animation: "celebrate 0.5s ease infinite",
            boxShadow: "0 6px 24px rgba(255,180,200,0.35)"
          }}>
            <div style={{ fontSize: 32 }}>🎉🥛🌈</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#ff6b9d", marginTop: 4 }}>
              30개 달성! 큰 우유팩 완성!
            </div>
            <div style={{ fontSize: 13, color: "#ffb3c8", marginTop: 2 }}>지구를 지켰어요! 🌍💚</div>
          </div>
        )}

        {/* Completed cartons */}
        {completedPages > 0 && (
          <div style={{
            background: "rgba(255,255,255,0.88)", borderRadius: 20, padding: "16px",
            marginBottom: 18, boxShadow: "0 4px 14px rgba(126,206,244,0.15)",
            border: "2px solid #c2e9fb"
          }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#7ecef4", marginBottom: 12 }}>
              🏆 완성된 큰 우유팩
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
              {Array.from({ length: completedPages }).map((_, i) => (
                <BigMilkCarton key={i} page={i + 1} />
              ))}
            </div>
          </div>
        )}

        {/* Current stamp page */}
        {!isFull && (
          <div style={{
            background: "rgba(255,255,255,0.88)", borderRadius: 20, padding: "16px",
            marginBottom: 18, boxShadow: "0 4px 14px rgba(126,206,244,0.15)",
            border: "2px solid #c2e9fb"
          }}>
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              marginBottom: 10
            }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#7ecef4" }}>
                📖 {currentPage}페이지
              </div>
              <div style={{
                background: "#e8f7ff", borderRadius: 20,
                padding: "4px 13px", fontSize: 12, color: "#7ecef4",
                fontWeight: 700, border: "1.5px solid #c2e9fb"
              }}>
                {currentPageStamps}/{STAMPS_PER_PAGE}
              </div>
            </div>
            <div style={{
              height: 10, background: "#c2e9fb", borderRadius: 99,
              marginBottom: 14, overflow: "hidden"
            }}>
              <div style={{
                height: "100%",
                width: `${(currentPageStamps / STAMPS_PER_PAGE) * 100}%`,
                background: "linear-gradient(90deg, #7ecef4, #c2e9fb)",
                borderRadius: 99, transition: "width 0.5s ease"
              }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 3 }}>
              {Array.from({ length: STAMPS_PER_PAGE }).map((_, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "center" }}>
                  <MilkStamp filled={i < currentPageStamps} animate={i === animIdx} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full completion */}
        {isFull && (
          <div style={{
            background: "linear-gradient(135deg, #fff0f5, #e8f5e9)",
            border: "2.5px solid #ffb3c8", borderRadius: 20, padding: 24,
            textAlign: "center", marginBottom: 18,
            animation: "floatIcon 2s ease-in-out infinite",
          }}>
            <div style={{ fontSize: 44 }}>🏆</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#ff6b9d", marginTop: 8 }}>
              모두 완성했어요!
            </div>
            <div style={{ fontSize: 14, color: "#ffb3c8", marginTop: 6 }}>
              150개 스탬프, 5개 큰 우유팩 달성!<br/>지구를 지키는 영웅이에요! 🌍✨
            </div>
          </div>
        )}

        {/* Add + Undo */}
        <div style={{
          background: "rgba(255,255,255,0.88)", borderRadius: 20, padding: "18px",
          boxShadow: "0 4px 14px rgba(126,206,244,0.15)",
          border: "2px solid #c2e9fb"
        }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#7ecef4", marginBottom: 14 }}>
            ✏️ 스탬프 추가 / 취소
          </div>

          {/* Count selector */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <button className="cnt-btn" onClick={() => setNewCount(Math.max(1, newCount - 1))}
              style={{
                width: 46, height: 46, borderRadius: 23,
                border: "2.5px solid #a8dff7", background: "#e8f7ff",
                fontSize: 22, color: "#7ecef4", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: "bold", transition: "transform 0.1s", fontFamily: "inherit"
              }}>−</button>
            <div style={{
              flex: 1, textAlign: "center",
              fontSize: 32, fontWeight: 700, color: "#7ecef4"
            }}>{newCount}개</div>
            <button className="cnt-btn" onClick={() => setNewCount(Math.min(30, newCount + 1))}
              style={{
                width: 46, height: 46, borderRadius: 23,
                border: "2.5px solid #a8dff7", background: "#e8f7ff",
                fontSize: 22, color: "#7ecef4", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: "bold", transition: "transform 0.1s", fontFamily: "inherit"
              }}>＋</button>
          </div>

          {/* 두 버튼 나란히 */}
          <div style={{ display: "flex", gap: 10 }}>
            {!isFull && (
              <button className="add-btn" onClick={handleAdd}
                style={{
                  flex: 1,
                  background: "linear-gradient(135deg, #7ecef4, #c2e9fb)",
                  border: "none", borderRadius: 16, padding: "15px",
                  fontSize: 17, fontWeight: 700, color: "white",
                  cursor: "pointer", fontFamily: "inherit",
                  boxShadow: "0 6px 18px rgba(126,206,244,0.5)",
                  transition: "transform 0.1s",
                }}>
                🥛 {newCount}개 찍기!
              </button>
            )}
            <button className="undo-btn"
              onClick={() => stamps > 0 && setShowUndoConfirm(true)}
              style={{
                flex: isFull ? 1 : "0 0 auto",
                minWidth: isFull ? "auto" : 100,
                background: stamps > 0
                  ? "linear-gradient(135deg, #ffe0ea, #ffd6a5)"
                  : "#f0f0f0",
                border: "none", borderRadius: 16, padding: "15px",
                fontSize: 17, fontWeight: 700,
                color: stamps > 0 ? "white" : "#ccc",
                cursor: stamps > 0 ? "pointer" : "not-allowed",
                fontFamily: "inherit",
                boxShadow: stamps > 0 ? "0 6px 18px rgba(255,200,200,0.4)" : "none",
                transition: "transform 0.1s",
              }}>
              ↩️ 취소
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function App() {
  const [stampData, setStampData] = useState(null);
  const [selectedChild, setSelectedChild] = useState(null);
  const [saveStatus, setSaveStatus] = useState("saved");

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await window.storage.get(STORAGE_KEY);
        if (result && result.value) {
          const parsed = JSON.parse(result.value);
          const merged = initialData();
          Object.keys(parsed).forEach(k => {
            if (merged.hasOwnProperty(k)) merged[k] = parsed[k];
          });
          setStampData(merged);
        } else {
          setStampData(initialData());
        }
      } catch {
        setStampData(initialData());
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (stampData === null) return;
    const save = async () => {
      setSaveStatus("saving");
      try {
        await window.storage.set(STORAGE_KEY, JSON.stringify(stampData));
        setSaveStatus("saved");
      } catch {
        setSaveStatus("error");
      }
    };
    save();
  }, [stampData]);

  const handleAdd = (name, count) => {
    setStampData(prev => ({
      ...prev,
      [name]: Math.min(MAX_STAMPS, prev[name] + count)
    }));
  };

  const handleUndo = (name, count) => {
    setStampData(prev => ({
      ...prev,
      [name]: Math.max(0, prev[name] - count)
    }));
  };

  if (stampData === null) {
    return (
      <div style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        background: "linear-gradient(160deg, #fff0f7, #f0f4ff)",
        fontFamily: "'Gaegu', cursive"
      }}>
        <style>{`@keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }`}</style>
        <div style={{ fontSize: 52, animation: "spin 1.5s linear infinite" }}>🥛</div>
        <div style={{ fontSize: 18, color: "#ffb3c8", marginTop: 14, fontWeight: 700 }}>불러오는 중이에요...</div>
      </div>
    );
  }

  if (selectedChild) {
    return (
      <StampBook
        name={selectedChild}
        stamps={stampData[selectedChild]}
        onAdd={(count) => handleAdd(selectedChild, count)}
        onUndo={(count) => handleUndo(selectedChild, count)}
        onBack={() => setSelectedChild(null)}
      />
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #fff0f7 0%, #f0f4ff 50%, #f0fff8 100%)",
      fontFamily: "'Gaegu', 'Nanum Gothic', cursive",
      position: "relative", overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&family=Nanum+Gothic:wght@400;700;800&display=swap');
        @keyframes floatIcon { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-8px) scale(1.05)} }
        @keyframes floatDeco0 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-10px) rotate(5deg)} }
        @keyframes floatDeco1 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-14px) rotate(-5deg)} }
        @keyframes floatDeco2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        .child-card { transition: all 0.18s cubic-bezier(0.34,1.56,0.64,1); }
        .child-card:active { transform: scale(0.93) !important; }
        .child-card:hover { transform: translateY(-4px) scale(1.02); box-shadow: 0 10px 28px rgba(255,180,200,0.3) !important; }
      `}</style>

      <BgDecos />

      <div style={{
        background: "linear-gradient(135deg, #ffb3c8 0%, #ffd6a5 50%, #b5ead7 100%)",
        padding: "26px 20px 20px", textAlign: "center",
        boxShadow: "0 6px 24px rgba(255,179,200,0.35)",
        position: "relative", zIndex: 1,
      }}>
        <div style={{ fontSize: 44, marginBottom: 6,
          animation: "floatIcon 2s ease-in-out infinite", display: "inline-block" }}>🥛</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "white",
          textShadow: "0 2px 10px rgba(255,100,140,0.35)", lineHeight: 1.3 }}>
          🌍 지구를 지키는<br/>우유팩 모으기!
        </div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.9)", marginTop: 6,
          fontFamily: "'Nanum Gothic', sans-serif" }}>
          이름을 눌러서 스탬프를 찍어요 🌸
        </div>
      </div>

      <div style={{
        background: "rgba(255,255,255,0.9)", padding: "8px 16px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        boxShadow: "0 2px 10px rgba(255,180,200,0.15)",
        position: "relative", zIndex: 1,
        fontFamily: "'Nanum Gothic', sans-serif", fontSize: 11
      }}>
        <span style={{ color: "#ffb3c8" }}>
          🌸 {CHILDREN.length}명 &nbsp;|&nbsp; 📖 30개/페이지 &nbsp;|&nbsp; 🏆 최대 5페이지
        </span>
        <span style={{
          color: saveStatus === "saved" ? "#66c98a" : saveStatus === "saving" ? "#ffd6a5" : "#ffb3c8",
          fontWeight: 700
        }}>
          {saveStatus === "saved" ? "✅ 저장됨" : saveStatus === "saving" ? "💾 저장중..." : "⚠️ 오류"}
        </span>
      </div>

      <div style={{ padding: "16px 14px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 11 }}>
          {CHILDREN.map((name, idx) => {
            const s = stampData[name] ?? 0;
            const completedPages = Math.floor(s / STAMPS_PER_PAGE);
            const progress = (s % STAMPS_PER_PAGE) / STAMPS_PER_PAGE;
            const isFull = s >= MAX_STAMPS;
            const cardColors = [
              "#fff0f5","#f0f8ff","#f0fff4","#fff8f0","#f5f0ff",
              "#fff0f8","#f0ffff","#fffdf0","#f8f0ff","#f0f5ff",
              "#fff5f0","#f0fff8","#fff0fa","#f5fff0","#f0f0ff",
              "#fff8f5","#f5f0ff"
            ];
            return (
              <button key={name} className="child-card"
                onClick={() => setSelectedChild(name)}
                style={{
                  background: isFull ? "linear-gradient(135deg, #b5ead7, #c7f2a4)" : cardColors[idx % cardColors.length],
                  border: isFull ? "2.5px solid #b5ead7" : "2px solid #ffe0ea",
                  borderRadius: 20, padding: "14px 8px", cursor: "pointer",
                  boxShadow: "0 3px 12px rgba(255,180,200,0.18)",
                  textAlign: "center", fontFamily: "inherit",
                  position: "relative", overflow: "hidden"
                }}>
                <div style={{
                  position: "absolute", bottom: 0, left: 0,
                  height: `${progress * 100}%`, width: "100%",
                  background: "linear-gradient(180deg, transparent, rgba(255,179,200,0.08))",
                  transition: "height 0.5s ease", borderRadius: "0 0 18px 18px"
                }} />
                {isFull && (
                  <div style={{
                    position: "absolute", top: 7, right: 7,
                    background: "#66c98a", borderRadius: 12,
                    padding: "2px 7px", fontSize: 9, color: "white",
                    fontWeight: 700, fontFamily: "'Nanum Gothic', sans-serif"
                  }}>완료🌿</div>
                )}
                <div style={{ fontSize: 26, marginBottom: 2 }}>
                  {isFull ? "🌍" : s === 0 ? "🥛" : "🌸"}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#555",
                  marginBottom: 5, fontFamily: "'Nanum Gothic', sans-serif" }}>{name}</div>
                {completedPages > 0 && (
                  <div style={{ fontSize: 11, marginBottom: 4 }}>{"🥛".repeat(completedPages)}</div>
                )}
                <div style={{ height: 6, background: "#ffe0ea", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{
                    height: "100%",
                    width: `${s === 0 ? 0 : (s % STAMPS_PER_PAGE) === 0 && s > 0 ? 100 : progress * 100}%`,
                    background: isFull ? "linear-gradient(90deg, #66c98a, #a8e6cf)" : "linear-gradient(90deg, #ffb3c8, #ffd6a5)",
                    borderRadius: 99, transition: "width 0.5s"
                  }} />
                </div>
                <div style={{ fontSize: 10, color: "#ccc", marginTop: 4,
                  fontFamily: "'Nanum Gothic', sans-serif" }}>{s}/{MAX_STAMPS}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
