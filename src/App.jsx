import React, { useState, createContext, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

/* ---------------- Context ---------------- */
const VotingContext = createContext();

const VotingProvider = ({ children }) => {
  const [votes, setVotes] = useState({
    A: 0,
    B: 0,
    C: 0,
  });

  const castVote = (candidate) => {
    setVotes((prev) => ({
      ...prev,
      [candidate]: prev[candidate] + 1,
    }));
  };

  return (
    <VotingContext.Provider value={{ votes, castVote }}>
      {children}
    </VotingContext.Provider>
  );
};

const useVoting = () => useContext(VotingContext);

/* ---------------- Components ---------------- */
const Navbar = () => (
  <nav className="navbar">
    <h1>Voting App</h1>
    <div>
      <Link to="/">Vote</Link>
      <Link to="/results">Results</Link>
    </div>
  </nav>
);

const CandidateCard = ({ name }) => {
  const { votes, castVote } = useVoting();

  return (
    <div className="candidate-card">
      <h2>{name}</h2>
      <p>Votes: {votes[name]}</p>

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{
            width: `${votes[name] * 10}%`, // simple progress
          }}
        ></div>
      </div>

      <button onClick={() => castVote(name)}>Vote</button>
    </div>
  );
};

/* ---------------- Pages ---------------- */
const VotePage = () => (
  <div className="container">
    <h2>Cast Your Vote</h2>
    <div className="candidates">
      <CandidateCard name="A" />
      <CandidateCard name="B" />
      <CandidateCard name="C" />
    </div>
  </div>
);

const ResultsPage = () => {
  const { votes } = useVoting();
  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  const leader =
    totalVotes === 0
      ? "No votes yet"
      : Object.keys(votes).reduce((a, b) =>
          votes[a] > votes[b] ? a : b
        );

  return (
    <div className="container">
      <h2>Results</h2>
      <p><strong>Leading Candidate:</strong> {leader}</p>

      <div className="results">
        <table>
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Votes</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(votes).map(([candidate, count]) => (
              <tr key={candidate}>
                <td>{candidate}</td>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ---------------- App ---------------- */
const App = () => {
  return (
    <VotingProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<VotePage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </Router>
      <footer>© 2025 Voting Application</footer>
    </VotingProvider>
  );
};

export default App;
