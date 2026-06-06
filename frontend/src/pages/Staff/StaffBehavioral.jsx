import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import axios from 'axios';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import './StaffDashboard.css';

const attendanceTrend = [
  { month: 'Jan', attendance: 85 },
  { month: 'Feb', attendance: 88 },
  { month: 'Mar', attendance: 80 },
  { month: 'Apr', attendance: 83 },
  { month: 'May', attendance: 87 },
  { month: 'Jun', attendance: 84 },
];

export default function StaffDashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  const totalStudents  = students.length;
  const avgAttendance  = totalStudents
    ? (students.reduce((s, st) => s + (parseFloat(st.attendance) || 0), 0) / totalStudents).toFixed(1)
    : 0;
  const avgMarks       = totalStudents
    ? (students.reduce((s, st) => s + (parseFloat(st.gpa) || 0), 0) / totalStudents).toFixed(2)
    : 0;
  const riskStudents   = students.filter(s => s.risk === 'High');

  const deptPerformance = ['CSE', 'ECE', 'MECH', 'CIVIL'].map(dept => {
    const deptStudents = students.filter(s => s.department === dept);
    const avg = deptStudents.length
      ? (deptStudents.reduce((s, st) => s + (parseFloat(st.gpa) || 0), 0) / deptStudents.length).toFixed(2)
      : 0;
    return { class: dept, avg: parseFloat(avg) };
  });

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar title="Staff Dashboard" />
        <div className="dashboard-content">

          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card glass">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <p className="stat-label">Total Students</p>
                <p className="stat-value">{totalStudents}</p>
                <p className="stat-change positive">↑ Registered students</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">📅</div>
              <div className="stat-info">
                <p className="stat-label">Avg Attendance</p>
                <p className="stat-value">{avgAttendance}%</p>
                <p className="stat-change negative">↓ Institution average</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <p className="stat-label">Average GPA</p>
                <p className="stat-value">{avgMarks}</p>
                <p className="stat-change positive">↑ This semester</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">⚠️</div>
              <div className="stat-info">
                <p className="stat-label">At-Risk Students</p>
                <p className="stat-value">{riskStudents.length}</p>
                <p className="stat-change negative">↑ Needs attention</p>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="charts-grid-2">
            <div className="chart-card glass">
              <h3>Department GPA Comparison</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={deptPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)"/>
                  <XAxis dataKey="class" stroke="#94a3b8" fontSize={12}/>
                  <YAxis domain={[0, 10]} stroke="#94a3b8" fontSize={12}/>
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}/>
                  <Bar dataKey="avg" fill="#7c3aed" radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card glass">
              <h3>Institution Attendance Trend</h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={attendanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)"/>
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12}/>
                  <YAxis stroke="#94a3b8" fontSize={12}/>
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}/>
                  <Line type="monotone" dataKey="attendance" stroke="#93c5fd" strokeWidth={2} dot={{ fill: '#93c5fd' }}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* At Risk Students */}
          <div className="risk-card glass">
            <h3>⚠️ Students Needing Intervention</h3>
            <table className="risk-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>GPA</th>
                  <th>Attendance</th>
                  <th>Risk Level</th>
                </tr>
              </thead>
              <tbody>
                {riskStudents.length > 0 ? riskStudents.map(s => (
                  <tr key={s._id}>
                    <td>
                      <div className="student-name-cell">
                        <div className="student-avatar-sm">{s.name.charAt(0)}</div>
                        {s.name}
                      </div>
                    </td>
                    <td><span className="dept-tag">{s.department}</span></td>
                    <td><span className="gpa-val">{s.gpa}</span></td>
                    <td>{s.attendance}%</td>
                    <td>
                      <span className="risk-badge high">High</span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" style={{textAlign:'center', padding:'20px', color:'var(--text-secondary)'}}>
                      No high risk students! 🎉
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}