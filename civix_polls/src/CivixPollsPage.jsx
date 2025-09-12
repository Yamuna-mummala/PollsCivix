



// src/CivixPollsPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CivixPollsPage.css";

const CivixPollsPage = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("Active Polls");
  const [selectedLocation, setSelectedLocation] = useState("San Diego");

  const tabs = ["Active Polls", "Polls I Voted On", "My Polls", "Closed Polls"];
  const locations = ["San Diego", "Los Angeles", "Orange County"];

  const defaultPolls = [
    // ---------------- San Diego ----------------
    {
      id: 1,
      title: "Extend downtown park opening hours",
      status: "Active Polls",
      location: "San Diego",
      date: "2025-09-01",
      responses: 124,
      summary: "Should the downtown park be open until 10pm on weekends?",
      options: ["Yes", "No"],
      voteCounts: { Yes: 80, No: 44 },
    },
    {
      id: 2,
      title: "Add bike lanes on 5th Avenue",
      status: "Active Polls",
      location: "San Diego",
      date: "2025-09-05",
      responses: 87,
      summary: "Support adding dedicated bike lanes on 5th Avenue?",
      options: ["Yes", "No"],
      voteCounts: { Yes: 50, No: 37 },
    },
    {
      id: 3,
      title: "City library weekend timings",
      status: "Closed Polls",
      location: "San Diego",
      date: "2025-08-15",
      responses: 200,
      summary: "Should the city library open on Sundays?",
      options: ["Yes", "No"],
      voteCounts: { Yes: 120, No: 80 },
    },
    {
      id: 4,
      title: "Public transport fare review (Q3)",
      status: "Closed Polls",
      location: "San Diego",
      date: "2025-08-10",
      responses: 560,
      summary: "Are you satisfied with current bus & trolley fares?",
      options: ["Yes", "No"],
      voteCounts: { Yes: 300, No: 260 },
    },

    // ---------------- Los Angeles ----------------
    {
      id: 5,
      title: "Add LED streetlights on Ocean Ave",
      status: "Active Polls",
      location: "Los Angeles",
      date: "2025-08-25",
      responses: 78,
      summary: "Support replacing old lights with energy-efficient LEDs?",
      options: ["Yes", "No"],
      voteCounts: { Yes: 50, No: 28 },
    },
    {
      id: 6,
      title: "Repaint crosswalks near schools",
      status: "Active Polls",
      location: "Los Angeles",
      date: "2025-08-28",
      responses: 156,
      summary: "Should the city repaint all crosswalks near schools?",
      options: ["Yes", "No"],
      voteCounts: { Yes: 100, No: 56 },
    },
    {
      id: 7,
      title: "New recycling bins in downtown",
      status: "Closed Polls",
      location: "Los Angeles",
      date: "2025-07-30",
      responses: 90,
      summary: "Do you support more recycling bins in downtown areas?",
      options: ["Yes", "No"],
      voteCounts: { Yes: 60, No: 30 },
    },

    // ---------------- Orange County ----------------
    {
      id: 8,
      title: "Introduce night bus service",
      status: "Active Polls",
      location: "Orange County",
      date: "2025-09-02",
      responses: 50,
      summary: "Would you use a late-night bus service on weekends?",
      options: ["Yes", "No"],
      voteCounts: { Yes: 30, No: 20 },
    },
    {
      id: 9,
      title: "Community garden program expansion",
      status: "Closed Polls",
      location: "Orange County",
      date: "2025-07-20",
      responses: 312,
      summary: "Should community garden plots be doubled?",
      options: ["Yes", "No"],
      voteCounts: { Yes: 200, No: 112 },
    },
    {
      id: 10,
      title: "Upgrade local playgrounds",
      status: "Closed Polls",
      location: "Orange County",
      date: "2025-08-01",
      responses: 180,
      summary: "Do you support funding upgrades for local playgrounds?",
      options: ["Yes", "No"],
      voteCounts: { Yes: 120, No: 60 },
    },
  ];

  const [polls, setPolls] = useState(() => {
    try {
      const saved = localStorage.getItem("civix_polls");
      return saved ? JSON.parse(saved) : defaultPolls;
    } catch {
      return defaultPolls;
    }
  });

  useEffect(() => {
    localStorage.setItem("civix_polls", JSON.stringify(polls));
  }, [polls]);

  const filteredPolls = polls.filter(
    (poll) => poll.status === selectedTab && poll.location === selectedLocation
  );

  const handleVote = (poll) => {
    navigate(`/polls/${poll.id}`, { state: { poll } });
  };

  return (
    <div className="civix">
      <header className="civix-header">
        <div className="header-left"><div className="logo">CIVIX</div></div>
        <div className="header-right"><button className="signout">Sign Out</button></div>
      </header>

      <div className="civix-body">
        <aside className="sidebar">
          <div className="profile-card">
            <div className="avatar">S</div>
            <div className="profile-info">
              <p className="name">Sri</p>
              <p className="role">Unverified Official</p>
              <p className="location">{selectedLocation}, CA</p>
              <p className="id">204102000</p>
            </div>
          </div>
          <div className="menu-card">
            <ul className="menu">
              <li>🏠 Dashboard</li>
              <li>📜 Petitions</li>
              <li className="active">📊 Polls</li>
              <li>👥 Officials</li>
              <li>📑 Reports</li>
              <li>⚙️ Settings</li>
              <li>❓ Help & Support</li>
            </ul>
          </div>
        </aside>

        <main className="main-content">
          <div className="main-header">
            <div>
              <h2>Polls</h2>
              <p className="subtitle">Participate in community polls and make your voice heard.</p>
            </div>
            <button className="create-btn" onClick={() => navigate("/polls/create")}>
              + Create Poll
            </button>
          </div>

          <div className="polls-box">
            <div className="filters">
              <div className="left-tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    className={`tab ${selectedTab === tab ? "active" : ""}`}
                    onClick={() => setSelectedTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="right-filters">
                <div className="location-pill">
                  <span className="pin">📍</span>
                  <select
                    className="location-select"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                  >
                    {locations.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {filteredPolls.length > 0 ? (
              <ul className="poll-list">
                {filteredPolls.map((poll) => (
                  <li key={poll.id} className="poll-card">
                    <div className="poll-left">
                      <h3 className="poll-title">{poll.title}</h3>
                      <p className="poll-summary">{poll.summary}</p>
                      <p className="poll-meta">Posted: {poll.date} • Responses: {poll.responses}</p>
                    </div>

                    <div className="poll-actions">
                      {poll.status === "Closed Polls" ? (
                        <button className="vote-btn" onClick={() => handleVote(poll)}>
                          View Results
                        </button>
                      ) : (
                        <button className="vote-btn" onClick={() => handleVote(poll)}>
                          Vote Now
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="no-polls-card">
                <p>No polls found with the current filters.</p>
                <button
                  className="clear-btn"
                  onClick={() => {
                    setSelectedTab("Active Polls");
                    setSelectedLocation("San Diego");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          <div className="question-box">
            <h3>Have a question for your community?</h3>
            <p>Create a poll to gather input and understand public sentiment on local issues.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CivixPollsPage;
