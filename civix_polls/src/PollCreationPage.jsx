



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PollCreationPage.css";

const PollCreationPage = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [options, setOptions] = useState(["Option 1", "Option 2"]);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleAddOption = () => {
    setOptions([...options, `Option ${options.length + 1}`]);
  };

  const handleRemoveOption = (index) => {
    if (options.length > 2) {
      const copy = [...options];
      copy.splice(index, 1);
      setOptions(copy);
    }
  };

  const handleCreatePoll = () => {
    if (!title.trim() || !summary.trim()) return;

    const stored = JSON.parse(localStorage.getItem("civix_polls") || "[]");
    const newPoll = {
      id: stored.length + 1,
      title,
      summary,
      status: "Active Polls",
      location: "San Diego",
      date: new Date().toISOString().slice(0, 10),
      responses: 0,
      options,
    };
    localStorage.setItem("civix_polls", JSON.stringify([...stored, newPoll]));
    navigate("/polls");
  };

  return (
    <div className="civix">
      {/* header */}
      <header className="civix-header">
        <div className="header-left">
          <div className="logo">CIVIX</div>
        </div>
        <div className="header-right">
          <button className="signout">Sign Out</button>
        </div>
      </header>

      <div className="civix-body">
        {/* sidebar */}
        <aside className="sidebar">
          <div className="profile-card">
            <div className="avatar">S</div>
            <div className="profile-info">
              <p className="name">Sri</p>
              <p className="role">Unverified Official</p>
              <p className="location">San Diego, CA</p>
              <p className="id">204102000</p>
            </div>
          </div>
          <div className="menu-card">
            <ul className="menu">
              <li><span className="menu-icon">🏠</span> Dashboard</li>
              <li><span className="menu-icon">📄</span> Petitions</li>
              <li className="active"><span className="menu-icon">📊</span> Polls</li>
              <li><span className="menu-icon">🧑‍⚖️</span> Officials</li>
              <li><span className="menu-icon">📑</span> Reports</li>
              <li><span className="menu-icon">⚙️</span> Settings</li>
              <li><span className="menu-icon">❓</span> Help & Support</li>
            </ul>
          </div>
        </aside>

        {/* main */}
        <main className="main-content">
          <div className="main-header">
            <div>
              <h2>Create Poll</h2>
              <p className="subtitle">Create a new poll to engage your community.</p>
            </div>
            <button className="btn-muted" onClick={() => navigate("/polls")}>
              Back
            </button>
          </div>

          <div className="poll-create-card">
            <label className="form-label">Poll Title</label>
            <input
              className="form-input"
              placeholder="Enter poll title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label className="form-label">Description / Summary</label>
            <textarea
              className="form-input"
              placeholder="Enter a short description for the poll"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />

            <label className="form-label">Options</label>
            {options.map((opt, i) => (
              <div key={i} className="option-row">
                <input
                  className="form-input option-input"
                  type="text"
                  value={opt}
                  placeholder={`Option ${i + 1}`}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    className="remove-option-btn"
                    onClick={() => handleRemoveOption(i)}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}

            <div className="buttons-row">
              <button type="button" className="add-option-btn" onClick={handleAddOption}>
                + Add Option
              </button>
              <button className="create-btn" onClick={handleCreatePoll}>
                Create Poll
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PollCreationPage;
