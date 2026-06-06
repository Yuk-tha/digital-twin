import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import './StudentDashboard.css';

const marksData = [
  { month: 'Jan', marks: 72 },
  { month: 'Feb', marks: 75 },
  { month: 'Mar', marks: 68 },
  { month: 'Apr', marks: 80 },
  { month: 'May', marks: 85 },
  { month: 'Jun', marks: 82 },
];

const attendanceData = [
  { month: 'Jan', attendance: 88 },
  { month: 'Feb', attendance: 92 },
  { month: 'Mar', attendance: 78 },
  { month: 'Apr', attendance: 85 },
  { month: 'May', attendance: 90 },
  { month: 'Jun', attendance: 87 },
];

const subjectData = [
  { subject: 'Maths', marks: 85 },
  { subject: 'Physics', marks: 72 },
  { subject: 'CS', marks: 91 },
  { subject: 'English', marks: 78 },
  { subject: 'Chemistry', marks: 68 },
];

export default function StudentDashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar title="Student Dashboard" />
        <div className="dashboard-content">

          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card glass">
              <div className="stat-icon">📈</div>
              <div className="stat-info">
                <p className="stat-label">Current GPA</p>
                <p className="stat-value">8.2</p>
                <p className="stat-change positive">↑ +0.3 this semester</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">📅</div>
              <div className="stat-info">
                <p className="stat-label">Attendance</p>
                <p className="stat-value">87%</p>
                <p className="stat-change negative">↓ -2% this month</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">🧠</div>
              <div className="stat-info">
                <p className="stat-label">Behavior Score</p>
                <p className="stat-value">92/100</p>
                <p className="stat-change positive">↑ Stable</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">🤖</div>
              <div className="stat-info">
                <p className="stat-label">Predicted GPA</p>
                <p className="stat-value">8.5</p>
                <p className="stat-change positive">↑ AI Forecast</p>
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="charts-grid">
            <div className="chart-card glass">
              <h3>Marks Trend</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={marksData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)"/>
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12}/>
                  <YAxis stroke="#94a3b8" fontSize={12}/>
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}/>
                  <Line type="monotone" dataKey="marks" stroke="#a78bfa" strokeWidth={2} dot={{ fill: '#a78bfa' }}/>
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card glass">
              <h3>Attendance Trend</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)"/>
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12}/>
                  <YAxis stroke="#94a3b8" fontSize={12}/>
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}/>
                  <Line type="monotone" dataKey="attendance" stroke="#93c5fd" strokeWidth={2} dot={{ fill: '#93c5fd' }}/>
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card glass">
              <h3>Subject Performance</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={subjectData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)"/>
                  <XAxis dataKey="subject" stroke="#94a3b8" fontSize={11}/>
                  <YAxis stroke="#94a3b8" fontSize={12}/>
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}/>
                  <Bar dataKey="marks" fill="#7c3aed" radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Insights */}
          <div className="insights-card glass">
            <h3>🤖 AI Insights</h3>
            <div className="insights-list">
              <div className="insight-item warning">
                ⚠️ Attendance dropped by 2% — consider improving regularity
              </div>
              <div className="insight-item positive">
                ✅ Mathematics performance improving steadily
              </div>
              <div className="insight-item positive">
                ✅ Behavior score is stable and excellent
              </div>
              <div className="insight-item info">
                📊 Predicted GPA for next semester: 8.5
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}