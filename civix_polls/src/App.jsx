// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App




// import React from "react";
// import CivixPollsPage from "./CivixPollsPage";

// function App() {
//   return <CivixPollsPage />;
// }

// export default App;




// // src/App.jsx
// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import CivixPollsPage from "./CivixPollsPage";
// import PollCreationPage from "./PollCreationPage";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Navigate to="/polls" replace />} />
//         <Route path="/polls" element={<CivixPollsPage />} />
//         <Route path="/polls/create" element={<PollCreationPage />} />
//         <Route path="/polls/:id" element={<div style={{ padding: 24 }}>Poll Voting (placeholder)</div>} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;




// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import CivixPollsPage from "./CivixPollsPage";   // adjust path if needed
import PollCreationPage from "./PollCreationPage"; // we will create this file
import PollVotingPage from "./PollVotingPage";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/polls" replace />} />
        <Route path="/polls" element={<CivixPollsPage />} />
        <Route path="/polls/create" element={<PollCreationPage />} />
        {/* placeholder for voting page */}
        {/* <Route path="/polls/:id" element={<div style={{ padding: 24 }}>Poll Voting (placeholder)</div>} /> */}
        <Route path="/polls/:id" element={<PollVotingPage />} />

      </Routes>
    </Router>
  );
}

export default App;
