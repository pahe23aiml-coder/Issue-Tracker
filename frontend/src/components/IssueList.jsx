import IssueRow from "./IssueRow";

export default function IssueList({ issues, deleteIssue, startEdit }) {
  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Owner</th>
          <th>Status</th>
          <th>Created</th>
          <th>Effort</th>
          <th>Due</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {issues.map(i => (
          <IssueRow 
            key={i._id} 
            issue={i} 
            deleteIssue={deleteIssue}
            startEdit={startEdit}
          />
        ))}
      </tbody>
    </table>
  );
}
