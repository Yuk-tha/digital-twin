import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts';
import './AIPredictions.css';

const gpaForecast = [
  { semester: 'S1', gpa: 7.2 },
  { semester: 'S2', gpa: 7.8 },
  { semester: 'S3', gpa: 8.1 },
  { semester: 'S4', gpa: 8.2 },
  { semester: 'S5 (pred)', gpa: 8.5 },
  { semester: 'S6 (pred)', gpa: 8.7 },
];

const attendanceForecast = [
  { month: 'Jul', attendance: 87 },
  { month: 'Aug', attendance: 85 },
  { month: 'Sep', attendance: 89 },
  { month: 'Oct', attendance: 91 },
  { month: 'Nov', attendance: 88 },
];

const radarData = [
  { subject: 'Academics', value: 82 },
  { subject: 'Attendance', value: 87 },
  { subject: 'Behavior', value: 92 },
  { subject: 'Assignment', value: 78 },
  { subject: 'Participation', value: 85 },
];

export default function AIPredictions() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar title="AI Predictions" />
        <div className="dashboard-content">

          {/* Prediction Cards */}
          <div className="pred-cards">
            <div className="pred-card glass">
              <div className="pred-icon">🎓</div>
              <p className="pred-label">Next Semester GPA</p>
              <p className="pred-val gradient-text">8.5</p>
              <p className="pred-sub">↑ Improving trend</p>
            </div>
            <div className="pred-card glass">
              <div className="pred-icon">📅</div>
              <p className="pred-label">Attendance Forecast</p>
              <p className="pred-val" style={{color:'#93c5fd'}}>89%</p>
              <p className="pred-sub">↑ Expected to improve</p>
            </div>
            <div className="pred-card glass">
              <div className="pred-icon">⚠️</div>
              <p className="pred-label">Risk Score</p>
              <p className="pred-val" style={{color:'#10b981'}}>Low</p>
              <p className="pred-sub">✅ On track</p>
            </div>
            <div className="pred-card glass">
              <div className="pred-icon">💼</div>
              <p className="pred-label">Placement Probability</p>
              <p className="pred-val" style={{color:'#fcd34d'}}>82%</p>
              <p className="pred-sub">↑ Above average</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="pred-charts">
            <div className="chart-card glass">
              <h3>📈 GPA Forecast (Next 2 Semesters)</h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={gpaForecast}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)"/>
                  <XAxis dataKey="semester" stroke="#94a3b8" fontSize={12}/>
                  <YAxis domain={[6, 10]} stroke="#94a3b8" fontSize={12}/>
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}/>
                  <Line type="monotone" dataKey="gpa" stroke="#a78bfa" strokeWidth={2} dot={{ fill: '#a78bfa' }} strokeDasharray="5 5"/>
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card glass">
              <h3>📅 Attendance Forecast</h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={attendanceForecast}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)"/>
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12}/>
                  <YAxis domain={[70, 100]} stroke="#94a3b8" fontSize={12}/>
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}/>
                  <Line type="monotone" dataKey="attendance" stroke="#93c5fd" strokeWidth={2} dot={{ fill: '#93c5fd' }}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Radar + Recommendations */}
          <div className="pred-bottom">
            <div className="chart-card glass">
              <h3>🎯 Overall Performance Radar</h3>
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)"/>
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }}/>
                  <Radar dataKey="value" stroke="#a78bfa" fill="#7c3aed" fillOpacity={0.3}/>
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="recommendations glass">
              <h3>🤖 AI Recommendations</h3>
              <div className="rec-list">
                <div className="rec-item">
                  <span className="rec-icon">📚</span>
                  <div>
                    <p className="rec-title">Focus on Chemistry</p>
                    <p className="rec-desc">Your Chemistry score is below average. Dedicate 2 extra hours per week.</p>
                  </div>
                </div>
                <div className="rec-item">
                  <span className="rec-icon">📅</span>
                  <div>
                    <p className="rec-title">Maintain Attendance</p>
                    <p className="rec-desc">Keep attendance above 85% to stay in the safe zone for exams.</p>
                  </div>
                </div>
                <div className="rec-item">
                  <span className="rec-icon">🏆</span>
                  <div>
                    <p className="rec-title">Join Coding Club</p>
                    <p className="rec-desc">Extracurricular activities improve your placement probability by 15%.</p>
                  </div>
                </div>
                <div className="rec-item">
                  <span className="rec-icon">💡</span>
                  <div>
                    <p className="rec-title">Assignment Completion</p>
                    <p className="rec-desc">Completing all assignments on time can boost your GPA by 0.3 points.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}