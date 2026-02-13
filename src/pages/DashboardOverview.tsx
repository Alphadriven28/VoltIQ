import {
    Truck,
    Zap,
    Activity,
    AlertTriangle,
    Battery,
    Clock,
    ArrowUpDown,
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
    LineChart, Line, CartesianGrid, Legend,
} from 'recharts';
import KpiCard from '../components/shared/KpiCard';
import ChartCard from '../components/shared/ChartCard';
import StatusBadge from '../components/shared/StatusBadge';
import { kpis, sohDistribution, degradationTrend, depotHealth, vehicles } from '../data/mockData';
import { useState, useMemo } from 'react';
import './DashboardOverview.css';

export default function DashboardOverview() {
    const [sortField, setSortField] = useState<string>('riskScore');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [filterStatus, setFilterStatus] = useState<string>('All');

    const riskVehicles = useMemo(() => {
        let data = vehicles.filter(v => v.riskStatus === 'Critical' || v.riskStatus === 'Monitor' || filterStatus === 'All');
        if (filterStatus !== 'All') {
            data = vehicles.filter(v => v.riskStatus === filterStatus);
        }
        data.sort((a, b) => {
            const aVal = a[sortField as keyof typeof a];
            const bVal = b[sortField as keyof typeof b];
            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
            }
            return sortDir === 'asc'
                ? String(aVal).localeCompare(String(bVal))
                : String(bVal).localeCompare(String(aVal));
        });
        return data.slice(0, 15);
    }, [sortField, sortDir, filterStatus]);

    const handleSort = (field: string) => {
        if (sortField === field) {
            setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortField(field);
            setSortDir('desc');
        }
    };

    const SortIcon = ({ field }: { field: string }) => (
        <ArrowUpDown
            size={12}
            style={{
                opacity: sortField === field ? 1 : 0.3,
                marginLeft: 4,
                verticalAlign: 'middle',
            }}
        />
    );

    return (
        <div className="page">
            <div className="page-header">
                <h1 className="page-title">Dashboard Overview</h1>
                <p className="page-subtitle">Real-time fleet battery intelligence — Last updated 2 min ago</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-6 animate-stagger" style={{ marginBottom: 'var(--space-8)' }}>
                <KpiCard
                    label="Total Vehicles"
                    value={kpis.totalVehicles}
                    trend={kpis.trends.totalVehicles}
                    sparklineData={kpis.sparklines.totalVehicles}
                    accentColor="#2563EB"
                    icon={<Truck size={18} color="#2563EB" />}
                    iconBg="#DBEAFE"
                />
                <KpiCard
                    label="Active Vehicles"
                    value={kpis.activeVehicles}
                    trend={kpis.trends.activeVehicles}
                    sparklineData={kpis.sparklines.activeVehicles}
                    accentColor="#10B981"
                    icon={<Zap size={18} color="#10B981" />}
                    iconBg="#D1FAE5"
                />
                <KpiCard
                    label="Avg Fleet SOH"
                    value={kpis.avgFleetSoh}
                    unit="%"
                    trend={kpis.trends.avgFleetSoh}
                    sparklineData={kpis.sparklines.avgFleetSoh}
                    accentColor="#8B5CF6"
                    icon={<Activity size={18} color="#8B5CF6" />}
                    iconBg="#EDE9FE"
                />
                <KpiCard
                    label="Vehicles at Risk"
                    value={kpis.vehiclesAtRisk}
                    trend={kpis.trends.vehiclesAtRisk}
                    sparklineData={kpis.sparklines.vehiclesAtRisk}
                    accentColor="#EF4444"
                    icon={<AlertTriangle size={18} color="#EF4444" />}
                    iconBg="#FEE2E2"
                />
                <KpiCard
                    label="Average SOC"
                    value={kpis.avgSoc}
                    unit="%"
                    trend={kpis.trends.avgSoc}
                    sparklineData={kpis.sparklines.avgSoc}
                    accentColor="#F59E0B"
                    icon={<Battery size={18} color="#F59E0B" />}
                    iconBg="#FEF3C7"
                />
                <KpiCard
                    label="Fleet Downtime"
                    value={kpis.fleetDowntimePercent}
                    unit="%"
                    trend={kpis.trends.fleetDowntimePercent}
                    sparklineData={kpis.sparklines.fleetDowntimePercent}
                    accentColor="#6366F1"
                    icon={<Clock size={18} color="#6366F1" />}
                    iconBg="#EEF2FF"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-3 animate-stagger" style={{ marginBottom: 'var(--space-8)' }}>
                <ChartCard title="SOH Distribution" subtitle="Battery health across entire fleet">
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={sohDistribution} barSize={32}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                            <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    background: '#0F172A',
                                    border: 'none',
                                    borderRadius: 8,
                                    color: '#F8FAFC',
                                    fontSize: 12,
                                    padding: '8px 12px',
                                }}
                            />
                            <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Vehicles">
                                {sohDistribution.map((entry, index) => (
                                    <rect key={index} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Degradation Trend" subtitle="Average SOH over last 6 months">
                    <ResponsiveContainer width="100%" height={240}>
                        <LineChart data={degradationTrend}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                            <XAxis
                                dataKey="timestamp"
                                tick={{ fontSize: 11, fill: '#94A3B8' }}
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={(v) => v.substring(5)}
                            />
                            <YAxis
                                domain={['dataMin - 1', 'dataMax + 1']}
                                tick={{ fontSize: 11, fill: '#94A3B8' }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip
                                contentStyle={{
                                    background: '#0F172A',
                                    border: 'none',
                                    borderRadius: 8,
                                    color: '#F8FAFC',
                                    fontSize: 12,
                                    padding: '8px 12px',
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="value"
                                stroke="#2563EB"
                                strokeWidth={2.5}
                                dot={{ r: 3, fill: '#2563EB', stroke: '#fff', strokeWidth: 2 }}
                                activeDot={{ r: 5 }}
                                name="Avg SOH %"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Fleet Health by Depot" subtitle="Average SOH per depot location">
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={depotHealth} barSize={28}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                            <XAxis dataKey="depot" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                            <YAxis domain={[70, 100]} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    background: '#0F172A',
                                    border: 'none',
                                    borderRadius: 8,
                                    color: '#F8FAFC',
                                    fontSize: 12,
                                    padding: '8px 12px',
                                }}
                            />
                            <Bar dataKey="avgSoh" fill="#8B5CF6" radius={[6, 6, 0, 0]} name="Avg SOH %" />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* Risk Overview Table */}
            <ChartCard
                title="Risk Overview"
                subtitle="Vehicles sorted by risk score — click headers to sort"
                actions={
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                        {['All', 'Critical', 'Monitor', 'Normal'].map(s => (
                            <button
                                key={s}
                                className={`btn btn-sm ${filterStatus === s ? 'btn-primary' : 'btn-secondary'}`}
                                onClick={() => setFilterStatus(s)}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                }
            >
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th onClick={() => handleSort('id')}>Vehicle ID <SortIcon field="id" /></th>
                                <th onClick={() => handleSort('soh')}>SOH <SortIcon field="soh" /></th>
                                <th onClick={() => handleSort('riskScore')}>Risk Score <SortIcon field="riskScore" /></th>
                                <th onClick={() => handleSort('failureProbability')}>Failure Prob. <SortIcon field="failureProbability" /></th>
                                <th>Dominant Risk Factor</th>
                                <th>Recommended Action</th>
                                <th onClick={() => handleSort('riskStatus')}>Status <SortIcon field="riskStatus" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            {riskVehicles.map(v => (
                                <tr key={v.id}>
                                    <td style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{v.id}</td>
                                    <td>
                                        <span style={{
                                            color: v.soh >= 90 ? 'var(--color-success)' : v.soh >= 80 ? 'var(--color-warning)' : 'var(--color-critical)',
                                            fontWeight: 600
                                        }}>
                                            {v.soh}%
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <div style={{
                                                width: 60,
                                                height: 6,
                                                background: 'var(--color-bg-alt)',
                                                borderRadius: 3,
                                                overflow: 'hidden',
                                            }}>
                                                <div style={{
                                                    width: `${v.riskScore}%`,
                                                    height: '100%',
                                                    background: v.riskScore > 70 ? 'var(--color-critical)' : v.riskScore > 35 ? 'var(--color-warning)' : 'var(--color-success)',
                                                    borderRadius: 3,
                                                }} />
                                            </div>
                                            <span style={{ fontWeight: 600, fontSize: 12 }}>{v.riskScore}</span>
                                        </div>
                                    </td>
                                    <td style={{ fontWeight: 500 }}>{v.failureProbability}%</td>
                                    <td>{v.dominantRiskFactor}</td>
                                    <td style={{ fontSize: 12 }}>{v.recommendedAction}</td>
                                    <td><StatusBadge status={v.riskStatus} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </ChartCard>
        </div>
    );
}
