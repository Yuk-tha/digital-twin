import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import axios from 'axios';
import './StaffStudents.css';

const API = 'http://localhost:5000/api/students';

const subjectsBySemester = {
  1: ['Mathematics I', 'Physics', 'Chemistry', 'English', 'Engineering Graphics'],
  2: ['Mathematics II', 'Data Structures', 'Digital Electronics', 'Environmental Science', 'Programming Lab'],
  3: ['Discrete Mathematics', 'Computer Architecture', 'Operating Systems', 'Database Management', 'OOP'],
  4: ['Theory of Computation', 'Computer Networks', 'Software Engineering', 'Microprocessors', 'Web Technology'],
  5: ['Compiler Design', 'Machine Learning', 'Cloud Computing', 'Mobile Computing', 'Elective I'],
  6: ['Cryptography', 'Big Data', 'IoT', 'Project Management', 'Elective II'],
  7: ['Artificial Intelligence', 'Deep Learning', 'Distributed Systems', 'Elective III', 'Project I'],
  8: ['Advanced Networks', 'Research Methods', 'Elective IV', 'Project II', 'Internship'],
};

const getGrade = (marks) => {
  if (marks >= 90) return 'A+';
  if (marks >= 80) return 'A';
  if (marks >= 70) return 'B+';
  if (marks >= 60) return 'B';
  if (marks >= 50) return 'C';
  return 'F';
};

export default function StaffStudents() {
  const [students, setStudents]         = useState([]);
  const [search, setSearch]             = useState('');
  const [filterDept, setFilterDept]     = useState('All');
  const [showModal, setShowModal]       = useState(false);
  const [showMarksModal, setShowMarksModal] = useState(false);
  const [editStudent, setEditStudent]   = useState(null);
  const [marksStudent, setMarksStudent] = useState(null);
  const [loading, setLoading]           = useState(false);
  const [selectedSem, setSelectedSem]   = useState(1);
  const [semAttendance, setSemAttendance] = useState('');
  const [semMarks, setSemMarks]         = useState({});

  const [form, setForm] = useState({
    name: '', email: '', registerNo: '', department: 'CSE',
    semester: 1, gpa: '', attendance: '', behavior: '', risk: 'Low'
  });

  const navigate = useNavigate();
  const departments = ['All', 'CSE', 'ECE', 'MECH', 'CIVIL'];

  const fetchStudents = async () => {
    try {
      const res = await axios.get(API);
      setStudents(res.data);
    } catch (err) {
      console.error('Failed to fetch students:', err);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const filtered = students
    .filter(s => {
      const matchSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.registerNo.toLowerCase().includes(search.toLowerCase());
      const matchDept = filterDept === 'All' || s.department === filterDept;
      return matchSearch && matchDept;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const openAdd = () => {
    setEditStudent(null);
    setForm({ name: '', email: '', registerNo: '', department: 'CSE', semester: 1, gpa: '', attendance: '', behavior: '', risk: 'Low' });
    setShowModal(true);
  };

  const openEdit = (student) => {
    setEditStudent(student);
    setForm({ ...student });
    setShowModal(true);
  };

  const openMarks = (student) => {
    setMarksStudent(student);
    setSelectedSem(student.semester || 1);
    setSemAttendance('');
    setSemMarks({});
    // Load existing semester data if available
    const existingSem = student.semesters?.find(s => s.semesterNo === (student.semester || 1));
    if (existingSem) {
      setSemAttendance(existingSem.attendance || '');
      const marksObj = {};
      existingSem.marks?.forEach(m => { marksObj[m.subject] = m.marks; });
      setSemMarks(marksObj);
    }
    setShowMarksModal(true);
  };

  const handleSemChange = (sem, student) => {
    setSelectedSem(sem);
    const existingSem = student.semesters?.find(s => s.semesterNo === sem);
    if (existingSem) {
      setSemAttendance(existingSem.attendance || '');
      const marksObj = {};
      existingSem.marks?.forEach(m => { marksObj[m.subject] = m.marks; });
      setSemMarks(marksObj);
    } else {
      setSemAttendance('');
      setSemMarks({});
    }
  };

  const handleSaveMarks = async () => {
    if (!marksStudent) return;
    setLoading(true);
    try {
      const subjects = subjectsBySemester[selectedSem] || [];
      const marks = subjects.map(subject => ({
        subject,
        marks: parseFloat(semMarks[subject] || 0),
        grade: getGrade(parseFloat(semMarks[subject] || 0)),
        maxMarks: 100,
      }));

      await axios.put(`${API}/${marksStudent._id}/semester`, {
        semesterNo: selectedSem,
        attendance: parseFloat(semAttendance || 0),
        marks,
      });

      fetchStudents();
      setShowMarksModal(false);
    } catch (err) {
      console.error('Failed to save marks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this student?')) {
      try {
        await axios.delete(`${API}/${id}`);
        fetchStudents();
      } catch (err) {
        console.error('Failed to delete:', err);
      }
    }
  };

  const handleSave = async () => {
    if (!form.name || !form.registerNo) return;
    setLoading(true);
    try {
      if (editStudent) {
        await axios.put(`${API}/${editStudent._id}`, form);
      } else {
        // Add student to database
        await axios.post(API, form);
        // Auto-create login account if email provided
        if (form.email) {
          await axios.post('http://localhost:5000/api/auth/create-student', {
            name: form.name,
            email: form.email,
            registerNo: form.registerNo,
            department: form.department,
            semester: form.semester,
          });
          alert(`✅ Student added!\nLogin credentials:\nEmail: ${form.email}\nPassword: 123456`);
        }
      }
      fetchStudents();
      setShowModal(false);
    } catch (err) {
      console.error('Failed to save:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar title="Student Management" />
        <div className="dashboard-content">

          <div className="students-toolbar glass">
            <input
              className="search-input"
              placeholder="🔍 Search by name or register no..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="dept-filters">
              {departments.map(d => (
                <button
                  key={d}
                  className={`dept-btn ${filterDept === d ? 'active' : ''}`}
                  onClick={() => setFilterDept(d)}
                >{d}</button>
              ))}
            </div>
            <button className="add-btn" onClick={openAdd}>+ Add Student</button>
          </div>

          <div className="student-stats">
            <div className="stu-stat glass">
              <p className="stu-stat-val">{students.length}</p>
              <p className="stu-stat-lbl">Total Students</p>
            </div>
            <div className="stu-stat glass">
              <p className="stu-stat-val" style={{color:'#ef4444'}}>
                {students.filter(s => s.risk === 'High').length}
              </p>
              <p className="stu-stat-lbl">High Risk</p>
            </div>
            <div className="stu-stat glass">
              <p className="stu-stat-val" style={{color:'#f59e0b'}}>
                {students.filter(s => s.risk === 'Medium').length}
              </p>
              <p className="stu-stat-lbl">Medium Risk</p>
            </div>
            <div className="stu-stat glass">
              <p className="stu-stat-val" style={{color:'#10b981'}}>
                {students.filter(s => s.risk === 'Low').length}
              </p>
              <p className="stu-stat-lbl">Low Risk</p>
            </div>
          </div>

          <div className="students-table-wrap glass">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Reg No</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>GPA</th>
                  <th>Attendance</th>
                  <th>Behavior</th>
                  <th>Risk</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s._id}>
                    <td>
                      <div className="student-name-cell">
                        <div className="student-avatar-sm">{s.name.charAt(0)}</div>
                        {s.name}
                      </div>
                    </td>
                    <td>{s.registerNo}</td>
                    <td><span className="dept-tag">{s.department}</span></td>
                    <td>Sem {s.semester}</td>
                    <td><span className="gpa-val">{s.gpa}</span></td>
                    <td>
                      <div className="mini-bar-wrap">
                        <div className="mini-bar" style={{
                          width: s.attendance + '%',
                          background: s.attendance >= 85 ? '#10b981' : s.attendance >= 75 ? '#f59e0b' : '#ef4444'
                        }}/>
                        <span>{s.attendance}%</span>
                      </div>
                    </td>
                    <td>{s.behavior}/100</td>
                    <td>
                      <span className={`risk-badge ${s.risk?.toLowerCase()}`}>{s.risk}</span>
                    </td>
                    <td>
                      <div className="action-btns">
  <button className="view-btn" onClick={() => navigate(`/staff/student-view/${s._id}`)}>👁️ View</button>
  <button className="marks-btn" onClick={() => openMarks(s)}>📝 Marks</button>
  <button className="edit-btn" onClick={() => openEdit(s)}>✏️ Edit</button>
  <button className="del-btn" onClick={() => handleDelete(s._id)}>🗑️</button>
</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="no-results">No students found — click "+ Add Student" to add one!</div>
            )}
          </div>

        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal glass" onClick={e => e.stopPropagation()}>
            <h3>{editStudent ? '✏️ Edit Student' : '➕ Add Student'}</h3>
            <div className="modal-form">
              <div className="form-row">
  <div className="form-group">
    <label>Full Name</label>
    <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Enter name"/>
  </div>
  <div className="form-group">
    <label>Register No</label>
    <input value={form.registerNo} onChange={e => setForm({...form, registerNo: e.target.value})} placeholder="e.g. CS001"/>
  </div>
</div>
<div className="form-row">
  <div className="form-group" style={{gridColumn: 'span 2'}}>
    <label>📧 Student Email (for login)</label>
    <input
      type="email"
      value={form.email}
      onChange={e => setForm({...form, email: e.target.value})}
      placeholder="student@college.edu"
    />
  </div>
</div>
              <div className="form-row">
                <div className="form-group">
                  <label>Department</label>
                  <select value={form.department} onChange={e => setForm({...form, department: e.target.value})}>
                    <option>CSE</option><option>ECE</option><option>MECH</option><option>CIVIL</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Semester</label>
                  <select value={form.semester} onChange={e => setForm({...form, semester: Number(e.target.value)})}>
                    {[1,2,3,4,5,6,7,8].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>GPA</label>
                  <input type="number" value={form.gpa} onChange={e => setForm({...form, gpa: e.target.value})} placeholder="0.0 - 10.0" min="0" max="10" step="0.1"/>
                </div>
                <div className="form-group">
                  <label>Attendance %</label>
                  <input type="number" value={form.attendance} onChange={e => setForm({...form, attendance: e.target.value})} placeholder="0 - 100"/>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Behavior Score</label>
                  <input type="number" value={form.behavior} onChange={e => setForm({...form, behavior: e.target.value})} placeholder="0 - 100"/>
                </div>
                <div className="form-group">
                  <label>Risk Level</label>
                  <select value={form.risk} onChange={e => setForm({...form, risk: e.target.value})}>
                    <option>Low</option><option>Medium</option><option>High</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="save-btn" onClick={handleSave} disabled={loading}>
                {loading ? 'Saving...' : editStudent ? 'Update Student' : 'Add Student'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Marks Modal */}
      {showMarksModal && marksStudent && (
        <div className="modal-overlay" onClick={() => setShowMarksModal(false)}>
          <div className="modal marks-modal glass" onClick={e => e.stopPropagation()}>
            <h3>📝 Update Marks — {marksStudent.name}</h3>

            {/* Semester Selector */}
            <div className="sem-selector">
              {[1,2,3,4,5,6,7,8].map(sem => (
                <button
                  key={sem}
                  className={`sem-btn ${selectedSem === sem ? 'active' : ''}`}
                  onClick={() => handleSemChange(sem, marksStudent)}
                >Sem {sem}</button>
              ))}
            </div>

            {/* Attendance */}
            <div className="marks-attendance">
              <label>📅 Attendance % for Semester {selectedSem}</label>
              <input
                type="number"
                value={semAttendance}
                onChange={e => setSemAttendance(e.target.value)}
                placeholder="Enter attendance %"
                min="0" max="100"
              />
            </div>

            {/* Subjects & Marks */}
            <div className="marks-subjects">
              <h4>📚 Subject Marks</h4>
              {(subjectsBySemester[selectedSem] || []).map(subject => (
                <div className="mark-row" key={subject}>
                  <span className="subject-name">{subject}</span>
                  <input
                    type="number"
                    value={semMarks[subject] || ''}
                    onChange={e => setSemMarks({...semMarks, [subject]: e.target.value})}
                    placeholder="0-100"
                    min="0" max="100"
                    className="mark-input"
                  />
                  <span className="grade-preview">
                    {semMarks[subject] ? getGrade(parseFloat(semMarks[subject])) : '—'}
                  </span>
                </div>
              ))}
            </div>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowMarksModal(false)}>Cancel</button>
              <button className="save-btn" onClick={handleSaveMarks} disabled={loading}>
                {loading ? 'Saving...' : 'Save Marks'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}