import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import './StudentProfile.css';

export default function StudentProfile() {
  const { user } = useAuth();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSem, setSelectedSem] = useState(1);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/students/register/${user?.registerNo}`
        );
        setStudent(res.data);
        setSelectedSem(res.data.semester || 1);
      } catch (err) {
        console.error('Student not found in database:', err);
      } finally {
        setLoading(false);
      }
    };
    if (user?.registerNo) fetchStudent();
    else setLoading(false);
  }, [user]);

  const currentSemData = student?.semesters?.find(s => s.semesterNo === selectedSem);

  if (loading) return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar title="My Profile" />
        <div className="dashboard-content">
          <div className="glass" style={{padding:'40px', textAlign:'center', color:'var(--text-secondary)'}}>
            Loading your profile...
          </div>
        </div>
      </div>
    </div>
  );

  if (!student) return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar title="My Profile" />
        <div className="dashboard-content">
          <div className="glass" style={{padding:'40px', textAlign:'center'}}>
            <p style={{fontSize:'48px', marginBottom:'16px'}}>📭</p>
            <p style={{fontSize:'18px', fontWeight:'600', marginBottom:'8px'}}>Profile Not Set Up Yet</p>
            <p style={{color:'var(--text-secondary)', fontSize:'14px'}}>
              Your staff hasn't added your data yet. Please contact your staff/admin.
            </p>
            <p style={{color:'var(--text-secondary)', fontSize:'13px', marginTop:'12px'}}>
              Your Register No: <strong style={{color:'var(--purple-light)'}}>{user?.registerNo}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar title="My Profile" />
        <div className="dashboard-content">

          {/* Profile Header */}
          <div className="profile-header glass">
            <div className="profile-avatar">
              {student.name?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-details">
              <h2>{student.name}</h2>
              <p className="profile-sub">🎓 {student.department} — Semester {student.semester}</p>
              <p className="profile-sub">📧 {user?.email}</p>
              <p className="profile-sub">🪪 Reg No: {student.registerNo}</p>
            </div>
            <div className="profile-score-card">
              <div className="score-item">
                <p className="score-val">{student.gpa || '—'}</p>
                <p className="score-lbl">GPA</p>
              </div>
              <div className="score-item">
                <p className="score-val">{student.attendance || '—'}%</p>
                <p className="score-lbl">Attendance</p>
              </div>
              <div className="score-item">
                <p className="score-val">{student.behavior || '—'}</p>
                <p className="score-lbl">Behavior</p>
              </div>
            </div>
          </div>

          {/* Semester Selector */}
          <div className="glass" style={{padding:'20px'}}>
            <h3 style={{marginBottom:'16px', fontSize:'15px', fontWeight:'600'}}>📚 Select Semester</h3>
            <div style={{display:'flex', gap:'8px', flexWrap:'wrap'}}>
              {[1,2,3,4,5,6,7,8].map(sem => {
                const hasData = student.semesters?.some(s => s.semesterNo === sem);
                return (
                  <button
                    key={sem}
                    onClick={() => setSelectedSem(sem)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '8px',
                      border: selectedSem === sem ? 'none' : '1px solid var(--border-glass)',
                      background: selectedSem === sem
                        ? 'linear-gradient(135deg, #7c3aed, #3b82f6)'
                        : hasData ? 'rgba(124,58,237,0.1)' : 'transparent',
                      color: selectedSem === sem ? 'white' : hasData ? 'var(--purple-light)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: '500',
                    }}
                  >
                    Sem {sem} {hasData ? '✓' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Marks Table */}
          {currentSemData ? (
            <>
              {/* Attendance for selected semester */}
              <div className="glass" style={{padding:'20px'}}>
                <h3 style={{fontSize:'15px', fontWeight:'600', marginBottom:'12px'}}>
                  📅 Semester {selectedSem} Attendance
                </h3>
                <div style={{display:'flex', alignItems:'center', gap:'16px'}}>
                  <div style={{
                    width: '100%',
                    height: '10px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '5px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${currentSemData.attendance}%`,
                      height: '100%',
                      background: currentSemData.attendance >= 85 ? '#10b981' : currentSemData.attendance >= 75 ? '#f59e0b' : '#ef4444',
                      borderRadius: '5px',
                      transition: 'width 0.3s'
                    }}/>
                  </div>
                  <span style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: currentSemData.attendance >= 85 ? '#10b981' : currentSemData.attendance >= 75 ? '#f59e0b' : '#ef4444',
                    minWidth: '50px'
                  }}>
                    {currentSemData.attendance}%
                  </span>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    background: currentSemData.attendance >= 75 ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                    color: currentSemData.attendance >= 75 ? '#6ee7b7' : '#fca5a5',
                    border: `1px solid ${currentSemData.attendance >= 75 ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`
                  }}>
                    {currentSemData.attendance >= 85 ? '✅ Good' : currentSemData.attendance >= 75 ? '⚠️ Average' : '❌ Low'}
                  </span>
                </div>
              </div>

              {/* Subject Marks */}
              <div className="profile-section glass">
                <h3>📚 Semester {selectedSem} — Academic Records</h3>
                <table className="profile-table">
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Marks</th>
                      <th>Grade</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentSemData.marks?.map((row, i) => (
                      <tr key={i}>
                        <td>{row.subject}</td>
                        <td>{row.marks}/100</td>
                        <td><span className="grade-badge">{row.grade}</span></td>
                        <td>
                          <span className={`status-badge ${row.marks >= 50 ? 'pass' : 'risk'}`}>
                            {row.marks >= 75 ? '✅ Good' : row.marks >= 50 ? '⚠️ Average' : '❌ Fail'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="glass" style={{padding:'40px', textAlign:'center'}}>
              <p style={{fontSize:'32px', marginBottom:'12px'}}>📭</p>
              <p style={{color:'var(--text-secondary)', fontSize:'14px'}}>
                No data available for Semester {selectedSem} yet.
              </p>
              <p style={{color:'var(--text-secondary)', fontSize:'13px', marginTop:'8px'}}>
                Your staff will update your marks and attendance soon.
              </p>
            </div>
          )}

          {/* All Semesters Overview */}
          {student.semesters?.length > 0 && (
            <div className="profile-section glass">
              <h3>📊 All Semesters Overview</h3>
              <table className="profile-table">
                <thead>
                  <tr>
                    <th>Semester</th>
                    <th>Attendance</th>
                    <th>Subjects</th>
                    <th>Avg Marks</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {student.semesters
                    .sort((a, b) => a.semesterNo - b.semesterNo)
                    .map((sem, i) => {
                      const avgMarks = sem.marks?.length
                        ? (sem.marks.reduce((s, m) => s + m.marks, 0) / sem.marks.length).toFixed(1)
                        : '—';
                      return (
                        <tr key={i} style={{cursor:'pointer'}} onClick={() => setSelectedSem(sem.semesterNo)}>
                          <td><strong>Semester {sem.semesterNo}</strong></td>
                          <td>{sem.attendance}%</td>
                          <td>{sem.marks?.length || 0} subjects</td>
                          <td><span className="gpa-val">{avgMarks}</span></td>
                          <td>
                            <span className={`status-badge ${sem.attendance >= 75 ? 'pass' : 'risk'}`}>
                              {sem.attendance >= 75 ? '✅ Pass' : '❌ Low Attendance'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}