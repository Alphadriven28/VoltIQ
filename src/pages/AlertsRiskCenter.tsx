import { useState, useMemo } from 'react';
import {
    ShieldAlert, AlertTriangle, AlertCircle, Info, Filter,
} from 'lucide-react';
import StatusBadge from '../components/shared/StatusBadge';
import ChartCard from '../components/shared/ChartCard';
import { alerts } from '../data/mockData';
import './AlertsRiskCenter.css';

export default function AlertsRiskCenter() {
    const [severityFilter, setSeverityFilter] = useState<string>('All');
    const [statusFilter, setStatusFilter] = useState<string>('All');
    const [sortField, setSortField] = useState<string>('timeDetected');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

    const filtered = useMemo(() => {
        let data = [...alerts];
        if (severityFilter !== 'All') data = data.filter(a => a.severity === severityFilter);
        if (statusFilter !== 'All') data = data.filter(a => a.status === statusFilter);

        data.sort((a, b) => {
            const aVal = a[sortField as keyof typeof a] || '';
            const bVal = b[sortField as keyof typeof b] || '';
            return sortDir === 'asc'
                ? String(aVal).localeCompare(String(bVal))
                : String(bVal).localeCompare(String(aVal));
        });
        return data;
    }, [severityFilter, statusFilter, sortField, sortDir]);

    const handleSort = (field: string) => {
        if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortField(field); setSortDir('desc'); }
    };

    const severityIcon = (s: string) => {
        if (s === 'Critical') return <AlertTriangle size={14} color="var(--color-critical)" />;
        if (s === 'Warning') return <AlertCircle size={14} color="var(--color-warning)" />;
        return <Info size={14} color="var(--color-info)" />;
    };

    const stats = {
        total: alerts.length,
        critical: alerts.filter(a => a.severity === 'Critical').length,
        open: alerts.filter(a => a.status === 'Open').length,
        resolved: alerts.filter(a => a.status === 'Resolved').length,
    };

    return (
        <div className="page">
            <div className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div className="alerts-header-icon">
                        <ShieldAlert size={24} />
                    </div>
                    <div>
                        <h1 className="page-title">Alerts & Risk Center</h1>
                        <p className="page-subtitle">Central monitoring hub for battery anomalies and threshold violations</p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="alerts-stats animate-stagger" style={{ marginBottom: 'var(--space-6)' }}>
                <div className="alerts-stat-card">
                    <span className="alerts-stat-value">{stats.total}</span>
                    <span className="alerts-stat-label">Total Alerts</span>
                </div>
                <div className="alerts-stat-card alerts-stat-critical">
                    <span className="alerts-stat-value">{stats.critical}</span>
                    <span className="alerts-stat-label">Critical</span>
                </div>
                <div className="alerts-stat-card alerts-stat-open">
                    <span className="alerts-stat-value">{stats.open}</span>
                    <span className="alerts-stat-label">Open</span>
                </div>
                <div className="alerts-stat-card alerts-stat-resolved">
                    <span className="alerts-stat-value">{stats.resolved}</span>
                    <span className="alerts-stat-label">Resolved</span>
                </div>
            </div>

            {/* Alert Table */}
            <ChartCard
                title="Alert Log"
                subtitle={`Showing ${filtered.length} alerts`}
                actions={
                    <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', flexWrap: 'wrap' }}>
                        <Filter size={14} color="var(--color-text-tertiary)" />
                        <select className="input select" style={{ width: 130, padding: '6px 28px 6px 10px' }} value={severityFilter} onChange={e => setSeverityFilter(e.target.value)}>
                            <option value="All">All Severity</option>
                            <option value="Critical">Critical</option>
                            <option value="Warning">Warning</option>
                            <option value="Info">Info</option>
                        </select>
                        <select className="input select" style={{ width: 140, padding: '6px 28px 6px 10px' }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                            <option value="All">All Status</option>
                            <option value="Open">Open</option>
                            <option value="Acknowledged">Acknowledged</option>
                            <option value="Resolved">Resolved</option>
                        </select>
                    </div>
                }
            >
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th onClick={() => handleSort('severity')}>Severity</th>
                                <th onClick={() => handleSort('vehicleId')}>Vehicle ID</th>
                                <th onClick={() => handleSort('parameter')}>Parameter</th>
                                <th>Threshold</th>
                                <th onClick={() => handleSort('timeDetected')}>Time Detected</th>
                                <th onClick={() => handleSort('status')}>Status</th>
                                <th>Assigned To</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(alert => (
                                <tr key={alert.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            {severityIcon(alert.severity)}
                                            <StatusBadge status={alert.severity} />
                                        </div>
                                    </td>
                                    <td style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{alert.vehicleId}</td>
                                    <td>{alert.parameter}</td>
                                    <td style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 600 }}>{alert.thresholdValue}</td>
                                    <td style={{ fontSize: 12 }}>{new Date(alert.timeDetected).toLocaleString()}</td>
                                    <td><StatusBadge status={alert.status} /></td>
                                    <td style={{ fontSize: 12 }}>{alert.assignedTo}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </ChartCard>
        </div>
    );
}
