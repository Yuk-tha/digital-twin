import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import './StaffPredictions.css';

const semesterForecast = [
  { sem: 'S1', avg: 7.2 },
  { sem: 'S2', avg: 7.5 },
  { sem: 'S3', avg: 7.8 },
  { sem: 'S4', avg: 8.0 },
  { sem: 'S5 (pred)', avg: 8.2 },
  { sem: 'S6 (pred)', avg: 8.4 },
];

export default function StaffPredictions() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  const avgGpa        = students.length ? (students.reduce((s, st) => s + (parseFloat(st.gpa) || 0), 0) / students.length).toFixed(2) : 0;
  const avgAttendance = students.length ? (students.reduce((s, st) => s + (parseFloat(st.attendance) || 0), 0) / students.length).toFixed(1) : 0;
  const highRisk      = students.filter(s => s.risk === 'High').length;
  const dropoutRisk   = students.filter(s => s.attendance < 60 || s.gpa < 5).length;

  const deptPerformance = ['CSE', 'ECE', 'MECH', 'CIVIL'].map(dept => {
    const deptStudents = students.filter(s => s.department === dept);
    const avg = deptStudents.length
      ? (deptStudents.reduce((s, st) => s + (parseFloat(st.gpa) || 0), 0) / deptStudents.length).toFixed(2)
      : 0;
    return { dept, avg: parseFloat(avg), count: deptStudents.length };
  });

  const radarData = [
    { subject: 'Avg GPA',      value: parseFloat(avgGpa) * 10 },
    { subject: 'Attendance',   value: parseFloat(avgAttendance) },
    { subject: 'Low Risk %',   value: students.length ? (students.filter(s => s.risk === 'Low').length / students.length) * 100 : 0 },
    { subject: 'Behavior',     value: students.length ? students.reduce((s, st) => s + (st.behavior || 0), 0) / students.length : 0 },
    { subject: 'Placement',    value: parseFloat(avgGpa) >= 8.5 ? 95 : parseFloat(avgGpa) >= 7.5 ? 80 : 60 },
  ];

  const highRiskStudents = students
    .filter(s => s.risk === 'High' || s.attendance < 65 || s.gpa < 5.5)
    .sort((a, b) => a.gpa - b.gpa)
    .slice(0, 5);

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar title="AI Predictions — Institution" />
        <div className="dashboard-content">

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card glass">
              <div className="stat-icon">🎓</div>
              <div className="stat-info">
                <p className="stat-label">Predicted Avg GPA</p>
                <p className="stat-value gradient-text">{avgGpa}</p>
                <p className="stat-change positive">↑ Next semester forecast</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">📅</div>
              <div className="stat-info">
                <p className="stat-label">Avg Attendance</p>
                <p className="stat-value" style={{color:'#93c5fd'}}>{avgAttendance}%</p>
                <p className="stat-change">Institution wide</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">⚠️</div>
              <div className="stat-info">
                <p className="stat-label">High Risk Students</p>
                <p className="stat-value" style={{color:'#ef4444'}}>{highRisk}</p>
                <p className="stat-change negative">Needs intervention</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">🚨</div>
              <div className="stat-info">
                <p className="stat-label">Dropout Risk</p>
                <p className="stat-value" style={{color:'#f59e0b'}}>{dropoutRisk}</p>
                <p className="stat-change negative">Low attendance + GPA</p>
              </div>
            </div>
          </div>

          {/* Charts Row 1 */}
          <div className="charts-grid-2">
            <div className="chart-card glass">
              <h3>📈 Institution GPA Forecast</h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={semesterForecast}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)"/>
                  <XAxis dataKey="sem" stroke="#94a3b8" fontSize={12}/>
                  <YAxis domain={[6, 10]} stroke="#94a3b8" fontSize={12}/>
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}/>
                  <Line type="monotone" dataKey="avg" stroke="#a78bfa" strokeWidth={2} strokeDasharray="5 5" dot={{ fill: '#a78bfa' }}/>
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card glass">
              <h3>🏫 Department Performance</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={deptPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)"/>
                  <XAxis dataKey="dept" stroke="#94a3b8" fontSize={12}/>
                  <YAxis domain={[0, 10]} stroke="#94a3b8" fontSize={12}/>
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}/>
                  <Bar dataKey="avg" fill="#3b82f6" radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Charts Row 2 */}
          <div className="charts-grid-2">
            <div className="chart-card glass">
              <h3>🎯 Institution Performance Radar</h3>
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)"/>
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }}/>
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }}/>
                  <Radar dataKey="value" stroke="#a78bfa" fill="#7c3aed" fillOpacity={0.3} dot={{ fill: '#a78bfa', r: 4 }}/>
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* AI Recommendations */}
            <div className="recommendations glass">
              <h3>🤖 AI Recommendations</h3>
              <div className="rec-list">
                <div className="rec-item">
                  <span className="rec-icon">📚</span>
                  <div>
                    <p className="rec-title">Conduct Mentoring Sessions</p>
                    <p className="rec-desc">Schedule weekly mentoring for {highRisk} high-risk students to improve performance.</p>
                  </div>
                </div>
                <div className="rec-item">
                  <span className="rec-icon">📅</span>
                  <div>
                    <p className="rec-title">Attendance Intervention</p>
                    <p className="rec-desc">Students with attendance below 65% need immediate counseling.</p>
                  </div>
                </div>
                <div className="rec-item">
                  <span className="rec-icon">🏆</span>
                  <div>
                    <p className="rec-title">Academic Counseling</p>
                    <p className="rec-desc">Provide academic support for {dropoutRisk} students at dropout risk.</p>
                  </div>
                </div>
                <div className="rec-item">
                  <span className="rec-icon">💡</span>
                  <div>
                    <p className="rec-title">Department Focus</p>
                    <p className="rec-desc">Departments with avg GPA below 7.0 need curriculum review.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* High Risk Students */}
          <div className="risk-card glass">
            <h3>🚨 Students Requiring Immediate Intervention</h3>
            <table className="risk-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Department</th>
                  <th>GPA</th>
                  <th>Attendance</th>
                  <th>Risk</th>
                  <th>Action Needed</th>
                </tr>
              </thead>
              <tbody>
                {highRiskStudents.length > 0 ? highRiskStudents.map(s => (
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
                    <td><span className={`risk-badge ${s.risk?.toLowerCase()}`}>{s.risk}</span></td>
                    <td>
                      <span className="action-needed">
                        {s.attendance < 65 ? '📅 Attendance Counseling' : s.gpa < 5.5 ? '📚 Academic Support' : '🧠 Behavioral Guidance'}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="6" style={{textAlign:'center', padding:'20px', color:'var(--text-secondary)'}}>No high risk students! 🎉</td></tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}