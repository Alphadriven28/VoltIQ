import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Activity,
    Car,
    BrainCircuit,
    ShieldAlert,
    FileBarChart,
    Settings,
    Zap,
    HelpCircle,
} from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

const navItems = [
    { path: '/', label: 'Dashboard Overview', icon: LayoutDashboard, section: 'Main' },
    { path: '/fleet-health', label: 'Fleet Health', icon: Activity, section: 'Main' },
    { path: '/vehicle-diagnostics', label: 'Vehicle Diagnostics', icon: Car, section: 'Main' },
    { path: '/predictive-insights', label: 'Predictive Insights', icon: BrainCircuit, section: 'Intelligence' },
    { path: '/alerts', label: 'Alerts & Risk Center', icon: ShieldAlert, badge: 4, section: 'Intelligence' },
    { path: '/reports', label: 'Reports', icon: FileBarChart, section: 'Management' },
    { path: '/settings', label: 'Settings', icon: Settings, section: 'Management' },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
    const location = useLocation();

    const sections = [...new Set(navItems.map(item => item.section))];

    return (
        <>
            <div className={`sidebar-overlay ${open ? 'open' : ''}`} onClick={onClose} />
            <aside className={`sidebar ${open ? 'open' : ''}`}>
                <div className="sidebar-brand">
                    <div className="sidebar-logo">
                        <Zap size={20} />
                    </div>
                    <div className="sidebar-brand-text">
                        <span className="sidebar-brand-name">VoltIQ</span>
                        <span className="sidebar-brand-tag">Battery Intelligence</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {sections.map(section => (
                        <div key={section}>
                            <div className="sidebar-section-label">{section}</div>
                            {navItems
                                .filter(item => item.section === section)
                                .map(item => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
                                        onClick={onClose}
                                    >
                                        <item.icon className="sidebar-item-icon" size={20} />
                                        {item.label}
                                        {item.badge && (
                                            <span className="sidebar-item-badge">{item.badge}</span>
                                        )}
                                    </NavLink>
                                ))}
                        </div>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="sidebar-footer-item">
                        <HelpCircle size={18} />
                        Help & Support
                    </div>
                </div>
            </aside>
        </>
    );
}
