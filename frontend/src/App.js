import { useEffect, useState } from "react";
import IssueAdd from "./components/IssueAdd";
import IssueList from "./components/IssueList";
import IssueEdit from "./components/IssueEdit";

function App() {
  const [issues, setIssues] = useState([]);
  const [editData, setEditData] = useState(null);

  // READ
  useEffect(() => {
    fetch("http://localhost:5000/api/issues")
      .then(res => res.json())
      .then(data => setIssues(data));
  }, []);

  // CREATE
  const addIssue = async (issue) => {
    const res = await fetch("http://localhost:5000/api/issues", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(issue),
    });
    const newIssue = await res.json();
    setIssues([...issues, newIssue]);
  };

  // DELETE
  const deleteIssue = async (id) => {
    await fetch(`http://localhost:5000/api/issues/${id}`, { method: "DELETE" });
    setIssues(issues.filter(i => i._id !== id));
  };

  // START EDIT
  const startEdit = (issue) => setEditData(issue);

  // UPDATE
  const updateIssue = async (id, body) => {
    const res = await fetch(`http://localhost:5000/api/issues/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(body),
    });
    const updated = await res.json();

    setIssues(issues.map(i => i._id === id ? updated : i));
    setEditData(null);
  };

  return (
    <div>
      <h1>MERN Issue Tracker</h1>

      {editData ? (
        <IssueEdit 
          editData={editData} 
          updateIssue={updateIssue} 
          cancel={() => setEditData(null)} 
        />
      ) : (
        <IssueAdd addIssue={addIssue} />
      )}

      <IssueList 
        issues={issues} 
        deleteIssue={deleteIssue}
        startEdit={startEdit}
      />
    </div>
  );
}

export default App;
