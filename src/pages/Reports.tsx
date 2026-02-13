import {
    FileBarChart, Activity, Car, TrendingDown, Wrench,
    ShieldAlert, FileCheck, Download, CalendarClock, Clock,
} from 'lucide-react';
import { reportTypes } from '../data/mockData';
import './Reports.css';

const iconMap: Record<string, React.ReactNode> = {
    activity: <Activity size={24} />,
    car: <Car size={24} />,
    'trending-down': <TrendingDown size={24} />,
    wrench: <Wrench size={24} />,
    'shield-alert': <ShieldAlert size={24} />,
    'file-check': <FileCheck size={24} />,
};

const gradients = [
    'linear-gradient(135deg, #2563EB, #3B82F6)',
    'linear-gradient(135deg, #8B5CF6, #A78BFA)',
    'linear-gradient(135deg, #EF4444, #F97316)',
    'linear-gradient(135deg, #10B981, #34D399)',
    'linear-gradient(135deg, #F59E0B, #FBBF24)',
    'linear-gradient(135deg, #6366F1, #818CF8)',
];

export default function Reports() {
    return (
        <div className="page">
            <div className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div className="reports-header-icon">
                        <FileBarChart size={24} />
                    </div>
                    <div>
                        <h1 className="page-title">Reports</h1>
                        <p className="page-subtitle">Generate, export, and schedule fleet intelligence reports</p>
                    </div>
                </div>
            </div>

            <div className="reports-grid">
                {reportTypes.map((report, idx) => (
                    <div key={report.id} className="report-card card">
                        <div className="report-card-icon" style={{ background: gradients[idx] }}>
                            {iconMap[report.icon] || <FileBarChart size={24} />}
                        </div>
                        <h3 className="report-card-title">{report.title}</h3>
                        <p className="report-card-desc">{report.description}</p>
                        <div className="report-card-meta">
                            <div className="report-card-meta-item">
                                <Clock size={12} />
                                <span>Last: {report.lastGenerated}</span>
                            </div>
                            <div className="report-card-meta-item">
                                <CalendarClock size={12} />
                                <span>{report.frequency}</span>
                            </div>
                        </div>
                        <div className="report-card-actions">
                            <button className="btn btn-primary" style={{ flex: 1 }}>
                                <Download size={14} /> Export PDF
                            </button>
                            <button className="btn btn-secondary" style={{ flex: 1 }}>
                                <CalendarClock size={14} /> Schedule
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Scheduling Section */}
            <div className="card" style={{ marginTop: 'var(--space-8)' }}>
                <div className="card-header">
                    <div>
                        <h3 className="card-title">Automated Report Scheduling</h3>
                        <p className="card-subtitle">Configure automatic report generation and email delivery</p>
                    </div>
                </div>
                <div className="reports-schedule-grid">
                    <div className="reports-schedule-item">
                        <div className="reports-schedule-info">
                            <span className="reports-schedule-name">Weekly Fleet Health Summary</span>
                            <span className="reports-schedule-detail">Every Monday at 8:00 AM • PDF • ops-team@company.com</span>
                        </div>
                        <label className="reports-toggle">
                            <input type="checkbox" defaultChecked />
                            <span className="reports-toggle-slider" />
                        </label>
                    </div>
                    <div className="reports-schedule-item">
                        <div className="reports-schedule-info">
                            <span className="reports-schedule-name">Monthly Degradation Report</span>
                            <span className="reports-schedule-detail">1st of each month • PDF • management@company.com</span>
                        </div>
                        <label className="reports-toggle">
                            <input type="checkbox" defaultChecked />
                            <span className="reports-toggle-slider" />
                        </label>
                    </div>
                    <div className="reports-schedule-item">
                        <div className="reports-schedule-info">
                            <span className="reports-schedule-name">Risk Assessment Alert Digest</span>
                            <span className="reports-schedule-detail">Daily at 6:00 PM • Email • safety@company.com</span>
                        </div>
                        <label className="reports-toggle">
                            <input type="checkbox" />
                            <span className="reports-toggle-slider" />
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}
