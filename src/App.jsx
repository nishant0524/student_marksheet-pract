import { useMemo, useState } from 'react';

const initialResults = [
  {
    id: 'r1',
    studentName: 'Aisha Khan',
    rollNo: 12,
    className: '10-A',
    subject: 'Math',
    marks: 92,
    grade: 'A',
  },
  {
    id: 'r2',
    studentName: 'Ravi Sharma',
    rollNo: 8,
    className: '10-A',
    subject: 'Science',
    marks: 85,
    grade: 'A',
  },
  {
    id: 'r3',
    studentName: 'Sara Ali',
    rollNo: 15,
    className: '10-B',
    subject: 'English',
    marks: 78,
    grade: 'B',
  },
];

function gradeFromMarks(m) {
  if (m >= 90) return 'A';
  if (m >= 80) return 'B';
  if (m >= 70) return 'C';
  return 'D';
}

function Card({ children, className = '' }) {
  return <div className={`card ${className}`.trim()}>{children}</div>;
}

export default function App() {
  const [results, setResults] = useState(initialResults);

  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState('');

  const [form, setForm] = useState({
    studentName: '',
    rollNo: '',
    className: '',
    subject: '',
    marks: '',
  });

  const classes = useMemo(() => {
    const s = new Set(results.map((r) => r.className).filter(Boolean));
    return Array.from(s);
  }, [results]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return results.filter((r) => {
      const okQuery =
        !q ||
        r.studentName.toLowerCase().includes(q) ||
        String(r.rollNo).includes(q) ||
        r.subject.toLowerCase().includes(q);
      const okClass = !classFilter || r.className === classFilter;
      return okQuery && okClass;
    });
  }, [results, query, classFilter]);

  function submit(e) {
    e.preventDefault();

    const studentName = form.studentName.trim();
    const subject = form.subject.trim();
    const className = form.className.trim();

    const rollNo = Number(form.rollNo);
    const marks = Number(form.marks);

    if (!studentName) return alert('Student name is required');
    if (!Number.isFinite(rollNo)) return alert('Roll no must be a number');
    if (!className) return alert('Class is required');
    if (!subject) return alert('Subject is required');
    if (!Number.isFinite(marks) || marks < 0 || marks > 100)
      return alert('Marks must be between 0 and 100');

    const newResult = {
      id: `r_${Date.now()}`,
      studentName,
      rollNo,
      className,
      subject,
      marks,
      grade: gradeFromMarks(marks),
    };

    setResults((prev) => [newResult, ...prev]);
    setForm({ studentName: '', rollNo: '', className: '', subject: '', marks: '' });
  }

  return (
    <div className="page">
      <header className="header">
        <div>
          <div className="title">Student Result Management System</div>
          <div className="subtitle">Manage results and view them as cards</div>
        </div>
      </header>

      <div className="layout">
        <Card>
          <div className="sectionTitle">Add Result</div>
          <form onSubmit={submit} className="form">
            <label className="field">
              <div>Student Name</div>
              <input
                value={form.studentName}
                onChange={(e) => setForm((p) => ({ ...p, studentName: e.target.value }))}
                placeholder="e.g., John Doe"
              />
            </label>

            <div className="row2">
              <label className="field">
                <div>Roll No</div>
                <input
                  value={form.rollNo}
                  onChange={(e) => setForm((p) => ({ ...p, rollNo: e.target.value }))}
                  placeholder="e.g., 12"
                />
              </label>

              <label className="field">
                <div>Class</div>
                <input
                  value={form.className}
                  onChange={(e) => setForm((p) => ({ ...p, className: e.target.value }))}
                  placeholder="e.g., 10-A"
                />
              </label>
            </div>

            <div className="row2">
              <label className="field">
                <div>Subject</div>
                <input
                  value={form.subject}
                  onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                  placeholder="e.g., Math"
                />
              </label>

              <label className="field">
                <div>Marks (0-100)</div>
                <input
                  value={form.marks}
                  onChange={(e) => setForm((p) => ({ ...p, marks: e.target.value }))}
                  placeholder="e.g., 92"
                />
              </label>
            </div>

            <button className="btn primary" type="submit">
              Add Result
            </button>
          </form>
        </Card>

        <Card>
          <div className="sectionTitle">Search & Filter</div>
          <div className="form" style={{ gap: 10 }}>
            <label className="field">
              <div>Search</div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, roll no, subject"
              />
            </label>

            <label className="field">
              <div>Class Filter</div>
              <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
                <option value="">All</option>
                {classes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <div className="meta">
              Showing <b>{filtered.length}</b> result(s)
            </div>
          </div>
        </Card>
      </div>

      <div className="grid">
        {filtered.length === 0 ? (
          <div className="empty">No results found.</div>
        ) : (
          filtered.map((r) => (
            <div key={r.id} className="card resultCard">
              <div className="centerText">
                <div className="cardTitle">{r.studentName}</div>
                <div className="muted">
                  Roll No: <b>{r.rollNo}</b> • {r.className}
                </div>
                <div className="hr" />
                <div className="subject">{r.subject}</div>
                <div className="marks">
                  Marks: <b>{r.marks}</b>
                </div>
                <div className="gradePill">Grade: {r.grade}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

