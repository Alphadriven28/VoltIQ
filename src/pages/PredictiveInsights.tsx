import { useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
    CartesianGrid, Cell,
} from 'recharts';
import {
    BrainCircuit, AlertTriangle, TrendingDown, CheckCircle2,
    Clock, DollarSign, Wrench, ChevronRight,
} from 'lucide-react';
import ChartCard from '../components/shared/ChartCard';
import StatusBadge from '../components/shared/StatusBadge';
import { vehicles, degradationDrivers, recommendations } from '../data/mockData';
import './PredictiveInsights.css';

export default function PredictiveInsights() {
    const [recFilter, setRecFilter] = useState<string>('All');

    const filteredRecs = recFilter === 'All'
        ? recommendations
        : recommendations.filter(r => r.priority === recFilter);

    const riskVehicles = vehicles
        .filter(v => v.failureProbability > 5)
        .sort((a, b) => b.failureProbability - a.failureProbability)
        .slice(0, 10);

    return (
        <div className="page">
            <div className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div className="pi-header-icon">
                        <BrainCircuit size={24} />
                    </div>
                    <div>
                        <h1 className="page-title">Predictive Insights</h1>
                        <p className="page-subtitle">AI-powered failure prediction & degradation analysis</p>
                    </div>
                </div>
            </div>

            {/* Failure Prediction Panel */}
            <ChartCard
                title="Failure Prediction Panel"
                subtitle="Vehicles with highest predicted failure probability"
            >
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Vehicle ID</th>
                                <th>Failure Probability</th>
                                <th>Predicted Window</th>
                                <th>Risk Classification</th>
                                <th>Key Contributing Factor</th>
                                <th>SOH</th>
                                <th>RUL</th>
                            </tr>
                        </thead>
                        <tbody>
                            {riskVehicles.map(v => (
                                <tr key={v.id}>
                                    <td style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{v.id}</td>
                                    <td>
                                        <div className="pi-prob-cell">
                                            <div className="pi-prob-bar-bg">
                                                <div
                                                    className="pi-prob-bar-fill"
                                                    style={{
                                                        width: `${v.failureProbability}%`,
                                                        background: v.failureProbability > 30 ? 'var(--color-critical)' :
                                                            v.failureProbability > 15 ? 'var(--color-warning)' : 'var(--color-success)',
                                                    }}
                                                />
                                            </div>
                                            <span style={{ fontWeight: 700, fontSize: 13 }}>{v.failureProbability}%</span>
                                        </div>
                                    </td>
                                    <td style={{ fontSize: 12 }}>
                                        {v.failureProbability > 30 ? '1-3 months' :
                                            v.failureProbability > 15 ? '3-6 months' : '6-12 months'}
                                    </td>
                                    <td>
                                        <StatusBadge
                                            status={v.failureProbability > 30 ? 'Critical' :
                                                v.failureProbability > 15 ? 'Warning' : 'Low'}
                                        />
                                    </td>
                                    <td style={{ fontSize: 12 }}>{v.dominantRiskFactor}</td>
                                    <td style={{
                                        fontWeight: 600,
                                        color: v.soh >= 90 ? 'var(--color-success)' : v.soh >= 80 ? 'var(--color-warning)' : 'var(--color-critical)'
                                    }}>
                                        {v.soh}%
                                    </td>
                                    <td style={{ fontWeight: 500 }}>{v.rul} mo</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </ChartCard>

            {/* Charts Row */}
            <div className="grid grid-2" style={{ marginTop: 'var(--space-6)' }}>
                <ChartCard title="Degradation Driver Breakdown" subtitle="Contributing factors to fleet-wide battery degradation">
                    <ResponsiveContainer width="100%" height={320}>
                        <BarChart data={degradationDrivers} layout="vertical" barSize={20} margin={{ left: 40 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                            <XAxis type="number" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} unit="%" />
                            <YAxis
                                type="category"
                                dataKey="factor"
                                tick={{ fontSize: 11, fill: '#64748B' }}
                                axisLine={false}
                                tickLine={false}
                                width={160}
                            />
                            <Tooltip
                                contentStyle={{ background: '#0F172A', border: 'none', borderRadius: 8, color: '#F8FAFC', fontSize: 12 }}
                                formatter={(value: number) => [`${value}%`, 'Contribution']}
                            />
                            <Bar dataKey="contribution" radius={[0, 6, 6, 0]} name="Contribution %">
                                {degradationDrivers.map((entry, idx) => (
                                    <Cell key={idx} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>

                {/* AI Model Summary */}
                <div className="card pi-model-card">
                    <h3 className="card-title" style={{ marginBottom: 'var(--space-5)' }}>
                        <BrainCircuit size={18} style={{ verticalAlign: 'middle', marginRight: 8 }} />
                        AI Model Summary
                    </h3>
                    <div className="pi-model-grid">
                        <div className="pi-model-stat">
                            <span className="pi-model-stat-label">Model Type</span>
                            <span className="pi-model-stat-value">Ensemble (LSTM + XGBoost)</span>
                        </div>
                        <div className="pi-model-stat">
                            <span className="pi-model-stat-label">Training Data Points</span>
                            <span className="pi-model-stat-value">2.4M</span>
                        </div>
                        <div className="pi-model-stat">
                            <span className="pi-model-stat-label">Avg Confidence Score</span>
                            <span className="pi-model-stat-value" style={{ color: 'var(--color-success)' }}>91.4%</span>
                        </div>
                        <div className="pi-model-stat">
                            <span className="pi-model-stat-label">Prediction Accuracy (SOH)</span>
                            <span className="pi-model-stat-value" style={{ color: 'var(--color-primary)' }}>±1.8%</span>
                        </div>
                        <div className="pi-model-stat">
                            <span className="pi-model-stat-label">Last Retrained</span>
                            <span className="pi-model-stat-value">Feb 10, 2026</span>
                        </div>
                        <div className="pi-model-stat">
                            <span className="pi-model-stat-label">Features Used</span>
                            <span className="pi-model-stat-value">127</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Smart Recommendations */}
            <div style={{ marginTop: 'var(--space-6)' }}>
                <ChartCard
                    title="Smart Recommendations"
                    subtitle="AI-generated maintenance and optimization actions"
                    actions={
                        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                            {['All', 'High', 'Medium', 'Low'].map(p => (
                                <button
                                    key={p}
                                    className={`btn btn-sm ${recFilter === p ? 'btn-primary' : 'btn-secondary'}`}
                                    onClick={() => setRecFilter(p)}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                    }
                >
                    <div className="pi-recs-grid">
                        {filteredRecs.map(rec => (
                            <div key={rec.id} className="pi-rec-card">
                                <div className="pi-rec-header">
                                    <StatusBadge status={rec.priority} />
                                    <span className="pi-rec-vehicle">{rec.vehicleId}</span>
                                </div>
                                <h4 className="pi-rec-title">{rec.title}</h4>
                                <p className="pi-rec-desc">{rec.description}</p>
                                <div className="pi-rec-footer">
                                    <div className="pi-rec-meta">
                                        <span className="pi-rec-cost">
                                            <DollarSign size={13} />
                                            Est. savings: {rec.estimatedCostImpact}
                                        </span>
                                    </div>
                                    <div className="pi-rec-actions">
                                        {rec.status === 'Pending' ? (
                                            <>
                                                <button className="btn btn-sm btn-secondary">
                                                    <Wrench size={12} /> Schedule
                                                </button>
                                                <button className="btn btn-sm btn-primary">
                                                    <CheckCircle2 size={12} /> Resolve
                                                </button>
                                            </>
                                        ) : (
                                            <StatusBadge status={rec.status} />
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </ChartCard>
            </div>
        </div>
    );
}
