import React from "react";
import "./Dashboard.css";
import teluguIcon from "../../assets/languages/telugu.svg";
import englishIcon from "../../assets/languages/english.svg";
import hindiIcon from "../../assets/languages/hindi.svg";
import tamilIcon from "../../assets/languages/tamil.svg";
import marathiIcon from "../../assets/languages/marathi.svg";
import malayalamIcon from "../../assets/languages/malayalam.svg";
import japaneseIcon from "../../assets/languages/japanese.svg";

const languages = [
  { name: "తెలుగు", icon: teluguIcon },
  { name: "English", icon: englishIcon },
  { name: "हिन्दी", icon: hindiIcon },
  { name: "தமிழ்", icon: tamilIcon },
  { name: "मराठी", icon: marathiIcon },
  { name: "മലയാളം", icon: malayalamIcon },
  { name: "日本語", icon: japaneseIcon },
];

const Dashboard = () => {
  return (
    <>
      <h2 className="title-category">Dashboard</h2>
      <div className="dashboard-container">
        <div className="language-grid">
          {languages.map((lang, index) => (
            <div key={index} className="language-card">
              <img src={lang.icon} alt={lang.sub} className="lang-icon" />
              <div className="lang-text">
                <p className="lang-name">{lang.name}</p>
                <p className="lang-sub">{lang.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
