import { useState, useCallback, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import axios from 'axios';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts';
import './WhatIfSimulation.css';

export default function WhatIfSimulation() {
  const [attendance, setAttendance]       = useState(75);
  const [internalMarks, setInternalMarks] = useState(60);
  const [assignment, setAssignment]       = useState(50);
  const [behavior, setBehavior]           = useState(70);
  const [result, setResult] = useState({
    predicted_gpa:  '—',
    risk_level:     '—',
    placement_prob: '—',
    best_model:     '—',
    predictions: { linear_regression: 0, decision_tree: 0, random_forest: 0 }
  });
  const [loading, setLoading] = useState(false);

  const predict = useCallback(async (a, m, as_, b) => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/predict', {
        attendance:       a,
        internal_marks:   m,
        assignment_score: as_,
        behavior_score:   b,
      });
      setResult(res.data);
    } catch {
      const score = (a * 0.3) + (m * 0.4) + (as_ * 0.2) + (b * 0.1);
      const gpa = Math.min(10, Math.max(0, (score / 100) * 10)).toFixed(2);
      setResult({
        predicted_gpa:  parseFloat(gpa),
        risk_level:     gpa >= 8 ? 'Low' : gpa >= 6 ? 'Medium' : 'High',
        placement_prob: gpa >= 8.5 ? 95 : gpa >= 7.5 ? 80 : gpa >= 6.5 ? 60 : 35,
        best_model:     'Fallback Formula',
        predictions: {
          linear_regression: parseFloat(gpa),
          decision_tree:     parseFloat(gpa),
          random_forest:     parseFloat(gpa),
        },
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    predict(75, 60, 50, 70);
  }, [predict]);

  const handleChange = (setter, value) => {
    setter(value);
    const vals = {
      a:  setter === setAttendance    ? value : attendance,
      m:  setter === setInternalMarks ? value : internalMarks,
      as: setter === setAssignment    ? value : assignment,
      b:  setter === setBehavior      ? value : behavior,
    };
    predict(vals.a, vals.m, vals.as, vals.b);
  };

  const gpa       = result?.predicted_gpa ?? '—';
  const risk      = result?.risk_level    ?? '—';
  const placement = result?.placement_prob ?? '—';
  const bestModel = result?.best_model    ?? '—';

  const riskColor = risk === 'Low' ? '#10b981' : risk === 'Medium' ? '#f59e0b' : '#ef4444';
  const gpaNumeric = gpa !== '—' ? parseFloat(gpa) : 0;

  // All values normalized to 0-100 scale
  const radarData = [
    { subject: 'Attendance',  value: attendance },
    { subject: 'Marks',       value: internalMarks },
    { subject: 'Assignment',  value: assignment },
    { subject: 'Behavior',    value: behavior },
    { subject: 'GPA Score',   value: gpaNumeric * 10 },
  ];

  const compareData = [
    { name: 'Linear Reg',    gpa: result?.predictions?.linear_regression ?? 0 },
    { name: 'Decision Tree', gpa: result?.predictions?.decision_tree     ?? 0 },
    { name: 'Random Forest', gpa: result?.predictions?.random_forest     ?? 0 },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar title="What-If Simulation" />
        <div className="dashboard-content">
          <div className="sim-grid">

            {/* Sliders */}
            <div className="sim-controls glass">
              <h3>🧪 Adjust Parameters</h3>
              <p className="sim-desc">Move sliders — AI predicts your GPA in real time!</p>

              {[
                { label: '📅 Attendance',           val: attendance,    set: setAttendance },
                { label: '📝 Internal Marks',        val: internalMarks, set: setInternalMarks },
                { label: '📋 Assignment Completion', val: assignment,    set: setAssignment },
                { label: '🧠 Behavior Score',        val: behavior,      set: setBehavior },
              ].map(({ label, val, set }) => (
                <div className="slider-group" key={label}>
                  <div className="slider-header">
                    <span>{label}</span>
                    <span className="slider-val">{val}%</span>
                  </div>
                  <input
                    type="range" min="0" max="100" value={val}
                    className="sim-slider"
                    onChange={e => handleChange(set, Number(e.target.value))}
                  />
                  <div className="slider-range"><span>0%</span><span>100%</span></div>
                </div>
              ))}

              {loading && (
                <p style={{ color: 'var(--purple-light)', fontSize: 13, marginTop: 8 }}>
                  🤖 Predicting...
                </p>
              )}
              {bestModel !== '—' && (
                <div className="best-model-tag">
                  ✅ Best model: <strong>{bestModel}</strong>
                </div>
              )}

              <div className="gpa-display">
                <p className="gpa-display-label">Predicted GPA</p>
                <p className="gpa-display-val gradient-text">{gpa}</p>
                <p className="gpa-display-sub">/ 10.0 — {risk} Risk</p>
              </div>
            </div>

            {/* Results */}
            <div className="sim-results">
              <div className="result-cards">
                <div className="result-card glass">
                  <p className="result-label">Predicted GPA</p>
                  <p className="result-value gradient-text">{gpa}</p>
                  <p className="result-sub">out of 10.0</p>
                </div>
                <div className="result-card glass">
                  <p className="result-label">Risk Level</p>
                  <p className="result-value" style={{ color: riskColor }}>{risk}</p>
                  <p className="result-sub">based on inputs</p>
                </div>
                <div className="result-card glass">
                  <p className="result-label">Placement Chance</p>
                  <p className="result-value" style={{ color: '#93c5fd' }}>
                    {placement}{placement !== '—' ? '%' : ''}
                  </p>
                  <p className="result-sub">probability</p>
                </div>
              </div>

              <div className="chart-card glass">
                <h3>Performance Radar</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                    <PolarGrid stroke="rgba(255,255,255,0.15)"/>
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      tick={{ fill: '#94a3b8', fontSize: 10 }}
                      tickCount={5}
                    />
                    <Radar
                      dataKey="value"
                      stroke="#a78bfa"
                      fill="#7c3aed"
                      fillOpacity={0.4}
                      dot={{ fill: '#a78bfa', r: 4 }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card glass">
                <h3>Model Comparison</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={compareData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)"/>
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11}/>
                    <YAxis domain={[0, 10]} stroke="#94a3b8" fontSize={12}/>
                    <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}/>
                    <Bar dataKey="gpa" fill="#7c3aed" radius={[4,4,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}