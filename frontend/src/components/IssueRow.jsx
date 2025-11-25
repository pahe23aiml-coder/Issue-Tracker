export default function IssueRow({ issue, deleteIssue, startEdit }) {
  return (
    <tr>
      <td>{issue._id.slice(-5)}</td>
      <td>{issue.title}</td>
      <td>{issue.owner}</td>

      <td>{issue.status}</td>

      <td>{issue.created}</td>
      <td>{issue.effort}</td>
      <td>{issue.due}</td>

      <td>
        <button onClick={() => startEdit(issue)}>Edit</button>
        <button onClick={() => deleteIssue(issue._id)}>Delete</button>
      </td>
    </tr>
  );
}
