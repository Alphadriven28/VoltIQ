import { useState, useMemo } from 'react';
import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
    CartesianGrid, BarChart, Bar, AreaChart, Area,
} from 'recharts';
import {
    Battery, Thermometer, Zap, Gauge, Activity, AlertTriangle,
    Calendar, MapPin, Clock, Radio,
} from 'lucide-react';
import ChartCard from '../components/shared/ChartCard';
import StatusBadge from '../components/shared/StatusBadge';
import { vehicles, getVehicleTimeSeries } from '../data/mockData';
import './VehicleDiagnostics.css';

const tabs = ['Voltage', 'Current', 'Temperature', 'Charge Cycles', 'Energy Consumption'];

export default function VehicleDiagnostics() {
    const [selectedId, setSelectedId] = useState(vehicles[0].id);
    const [activeTab, setActiveTab] = useState(0);

    const vehicle = useMemo(() => vehicles.find(v => v.id === selectedId) || vehicles[0], [selectedId]);
    const timeSeries = useMemo(() => getVehicleTimeSeries(selectedId), [selectedId]);

    const metrics = [
        { label: 'SOH', value: `${vehicle.soh}%`, color: vehicle.soh >= 90 ? '#10B981' : vehicle.soh >= 80 ? '#F59E0B' : '#EF4444', icon: <Activity size={18} /> },
        { label: 'SOC', value: `${vehicle.soc}%`, color: vehicle.soc >= 50 ? '#10B981' : vehicle.soc >= 20 ? '#F59E0B' : '#EF4444', icon: <Battery size={18} /> },
        { label: 'Pack Voltage', value: `${vehicle.packVoltage}V`, color: '#2563EB', icon: <Zap size={18} /> },
        { label: 'Pack Current', value: `${vehicle.packCurrent}A`, color: '#8B5CF6', icon: <Gauge size={18} /> },
        { label: 'Max Temp', value: `${vehicle.maxTemp}°C`, color: vehicle.maxTemp > 40 ? '#EF4444' : '#F59E0B', icon: <Thermometer size={18} /> },
        { label: 'Min Temp', value: `${vehicle.minTemp}°C`, color: '#6366F1', icon: <Thermometer size={18} /> },
        { label: 'Int. Resistance', value: `${vehicle.internalResistance}mΩ`, color: vehicle.internalResistance > 90 ? '#EF4444' : '#3B82F6', icon: <Radio size={18} /> },
        { label: 'Imbalance Idx', value: `${vehicle.imbalanceIndex}`, color: vehicle.imbalanceIndex > 5 ? '#EF4444' : '#10B981', icon: <AlertTriangle size={18} /> },
    ];

    const chartDataMap = [
        timeSeries.voltage,
        timeSeries.current,
        timeSeries.temperature,
        timeSeries.chargeCycles,
        timeSeries.energyConsumption,
    ];

    const chartColors = ['#2563EB', '#8B5CF6', '#EF4444', '#10B981', '#F59E0B'];
    const chartLabels = ['Voltage (V)', 'Current (A)', 'Temperature (°C)', 'Cycles', 'Energy (kWh)'];

    return (
        <div className="page">
            <div className="page-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
                <div>
                    <h1 className="page-title">Vehicle Diagnostics</h1>
                    <p className="page-subtitle">Individual vehicle battery analysis & trend monitoring</p>
                </div>
                <select
                    className="input select"
                    style={{ width: 200 }}
                    value={selectedId}
                    onChange={e => setSelectedId(e.target.value)}
                >
                    {vehicles.map(v => (
                        <option key={v.id} value={v.id}>{v.id} — {v.name}</option>
                    ))}
                </select>
            </div>

            {/* Vehicle Header */}
            <div className="diag-header card" style={{ marginBottom: 'var(--space-6)' }}>
                <div className="diag-header-grid">
                    <div className="diag-header-item">
                        <span className="diag-header-label"><MapPin size={14} /> Vehicle ID</span>
                        <span className="diag-header-value">{vehicle.id}</span>
                    </div>
                    <div className="diag-header-item">
                        <span className="diag-header-label"><Battery size={14} /> Chemistry</span>
                        <span className="diag-header-value">{vehicle.chemistry}</span>
                    </div>
                    <div className="diag-header-item">
                        <span className="diag-header-label"><Calendar size={14} /> Commissioned</span>
                        <span className="diag-header-value">{vehicle.commissionDate}</span>
                    </div>
                    <div className="diag-header-item">
                        <span className="diag-header-label"><Gauge size={14} /> Mileage</span>
                        <span className="diag-header-value">{vehicle.mileage.toLocaleString()} km</span>
                    </div>
                    <div className="diag-header-item">
                        <span className="diag-header-label"><Activity size={14} /> Status</span>
                        <StatusBadge status={vehicle.status} />
                    </div>
                    <div className="diag-header-item">
                        <span className="diag-header-label"><Clock size={14} /> Last Sync</span>
                        <span className="diag-header-value" style={{ fontSize: '12px' }}>
                            {new Date(vehicle.lastSync).toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>

            {/* Battery Summary Metrics */}
            <div className="grid grid-4 animate-stagger" style={{ marginBottom: 'var(--space-6)' }}>
                {metrics.map(m => (
                    <div key={m.label} className="diag-metric-card card">
                        <div className="diag-metric-icon" style={{ color: m.color, background: `${m.color}15` }}>
                            {m.icon}
                        </div>
                        <div className="diag-metric-info">
                            <span className="diag-metric-label">{m.label}</span>
                            <span className="diag-metric-value" style={{ color: m.color }}>{m.value}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Trend Analysis Tabs */}
            <ChartCard title="Trend Analysis" subtitle="Historical battery parameter trends">
                <div className="tabs">
                    {tabs.map((tab, idx) => (
                        <button
                            key={tab}
                            className={`tab ${activeTab === idx ? 'active' : ''}`}
                            onClick={() => setActiveTab(idx)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                <ResponsiveContainer width="100%" height={320}>
                    {activeTab === 3 ? (
                        <BarChart data={chartDataMap[activeTab]} barSize={24}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                            <XAxis dataKey="timestamp" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{ background: '#0F172A', border: 'none', borderRadius: 8, color: '#F8FAFC', fontSize: 12 }}
                            />
                            <Bar dataKey="value" fill={chartColors[activeTab]} radius={[6, 6, 0, 0]} name={chartLabels[activeTab]} />
                        </BarChart>
                    ) : (
                        <AreaChart data={chartDataMap[activeTab]}>
                            <defs>
                                <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={chartColors[activeTab]} stopOpacity={0.2} />
                                    <stop offset="100%" stopColor={chartColors[activeTab]} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                            <XAxis
                                dataKey="timestamp"
                                tick={{ fontSize: 11, fill: '#94A3B8' }}
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={v => typeof v === 'string' && v.includes('-') ? v.substring(5) : v}
                            />
                            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{ background: '#0F172A', border: 'none', borderRadius: 8, color: '#F8FAFC', fontSize: 12 }}
                            />
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke={chartColors[activeTab]}
                                strokeWidth={2.5}
                                fill="url(#trendGrad)"
                                dot={{ r: 3, fill: chartColors[activeTab], stroke: '#fff', strokeWidth: 2 }}
                                name={chartLabels[activeTab]}
                            />
                        </AreaChart>
                    )}
                </ResponsiveContainer>
            </ChartCard>

            {/* Degradation Analysis */}
            <div className="grid grid-2" style={{ marginTop: 'var(--space-6)' }}>
                <ChartCard title="Internal Resistance Growth" subtitle="Resistance trend indicating cell degradation">
                    <ResponsiveContainer width="100%" height={260}>
                        <LineChart data={timeSeries.resistanceGrowth}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                            <XAxis dataKey="timestamp" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={v => v.substring(5)} />
                            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ background: '#0F172A', border: 'none', borderRadius: 8, color: '#F8FAFC', fontSize: 12 }} />
                            <Line type="monotone" dataKey="value" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 3 }} name="Resistance (mΩ)" />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>

                <div className="card diag-degradation-summary">
                    <h3 className="card-title" style={{ marginBottom: 'var(--space-5)' }}>Degradation Summary</h3>
                    <div className="diag-degrad-grid">
                        <div className="diag-degrad-item">
                            <span className="diag-degrad-label">Capacity Fade</span>
                            <span className="diag-degrad-value" style={{ color: 'var(--color-critical)' }}>{vehicle.capacityFade}%</span>
                            <div className="diag-degrad-bar">
                                <div style={{ width: `${vehicle.capacityFade * 3}%`, background: 'var(--color-critical)', height: '100%', borderRadius: 4 }} />
                            </div>
                        </div>
                        <div className="diag-degrad-item">
                            <span className="diag-degrad-label">Remaining Useful Life</span>
                            <span className="diag-degrad-value" style={{ color: vehicle.rul > 24 ? 'var(--color-success)' : 'var(--color-warning)' }}>
                                {vehicle.rul} months
                            </span>
                            <div className="diag-degrad-bar">
                                <div style={{ width: `${Math.min(vehicle.rul / 72 * 100, 100)}%`, background: vehicle.rul > 24 ? 'var(--color-success)' : 'var(--color-warning)', height: '100%', borderRadius: 4 }} />
                            </div>
                        </div>
                        <div className="diag-degrad-item">
                            <span className="diag-degrad-label">Model Confidence</span>
                            <span className="diag-degrad-value" style={{ color: 'var(--color-primary)' }}>{vehicle.modelConfidence}%</span>
                            <div className="diag-degrad-bar">
                                <div style={{ width: `${vehicle.modelConfidence}%`, background: 'var(--color-primary)', height: '100%', borderRadius: 4 }} />
                            </div>
                        </div>
                        <div className="diag-degrad-item">
                            <span className="diag-degrad-label">Degradation Velocity</span>
                            <span className="diag-degrad-value" style={{ color: vehicle.capacityFade > 15 ? 'var(--color-critical)' : 'var(--color-warning)' }}>
                                {(vehicle.capacityFade / 24).toFixed(2)}%/mo
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
