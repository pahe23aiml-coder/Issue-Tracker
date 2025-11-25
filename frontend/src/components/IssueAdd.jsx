export default function IssueAdd({ addIssue }) {
  const submit = (e) => {
    e.preventDefault();
    const f = e.target;

    addIssue({
      title: f.title.value,
      owner: f.owner.value,
      status: "Open",
      created: new Date().toISOString().split("T")[0],
      effort: Number(f.effort.value),
      due: f.due.value
    });

    f.reset();
  };

  return (
    <form onSubmit={submit}>
      <h3>Add Issue</h3>
      <input name="title" placeholder="Title" required /><br />
      <input name="owner" placeholder="Owner" required /><br />
      <input name="effort" type="number" placeholder="Effort" /><br />
      <input name="due" type="date" /><br />
      <button>Add</button>
    </form>
  );
}
