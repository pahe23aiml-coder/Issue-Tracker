export default function IssueEdit({ editData, updateIssue, cancel }) {
  const submit = (e) => {
    e.preventDefault();
    const f = e.target;

    updateIssue(editData._id, {
      title: f.title.value,
      owner: f.owner.value,
      status: f.status.value,
      effort: f.effort.value,
      due: f.due.value,
    });
  };

  return (
    <form onSubmit={submit}>
      <h3>Edit Issue</h3>

      <input name="title" defaultValue={editData.title} /><br />
      <input name="owner" defaultValue={editData.owner} /><br />

      <select name="status" defaultValue={editData.status}>
        <option>Open</option>
        <option>In Progress</option>
        <option>Closed</option>
      </select><br />

      <input name="effort" type="number" defaultValue={editData.effort} /><br />
      <input name="due" type="date" defaultValue={editData.due} /><br />

      <button>Save</button>
      <button type="button" onClick={cancel}>Cancel</button>
    </form>
  );
}
