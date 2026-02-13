import {
    Settings as SettingsIcon, User, Bell, ShieldCheck,
    Palette, Globe, Lock, Save,
} from 'lucide-react';
import './Settings.css';

export default function Settings() {
    return (
        <div className="page">
            <div className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div className="settings-header-icon">
                        <SettingsIcon size={24} />
                    </div>
                    <div>
                        <h1 className="page-title">Settings</h1>
                        <p className="page-subtitle">Manage your account, notifications, and platform preferences</p>
                    </div>
                </div>
            </div>

            <div className="settings-grid">
                {/* Profile Settings */}
                <div className="card settings-section">
                    <div className="settings-section-header">
                        <User size={20} color="var(--color-primary)" />
                        <h3 className="card-title">Profile Settings</h3>
                    </div>
                    <div className="settings-form">
                        <div className="settings-form-row">
                            <label className="settings-label">Full Name</label>
                            <input className="input" defaultValue="Aarush Kumar" />
                        </div>
                        <div className="settings-form-row">
                            <label className="settings-label">Email</label>
                            <input className="input" type="email" defaultValue="aarush@voltiq.io" />
                        </div>
                        <div className="settings-form-row">
                            <label className="settings-label">Role</label>
                            <select className="input select">
                                <option>Fleet Administrator</option>
                                <option>Battery Engineer</option>
                                <option>Operations Manager</option>
                                <option>Viewer</option>
                            </select>
                        </div>
                        <div className="settings-form-row">
                            <label className="settings-label">Organization</label>
                            <input className="input" defaultValue="Antigravity EV Fleet Services" />
                        </div>
                    </div>
                </div>

                {/* Notification Preferences */}
                <div className="card settings-section">
                    <div className="settings-section-header">
                        <Bell size={20} color="var(--color-warning)" />
                        <h3 className="card-title">Notification Preferences</h3>
                    </div>
                    <div className="settings-toggles">
                        {[
                            { label: 'Critical battery alerts', desc: 'Immediate notification for critical threshold violations', default: true },
                            { label: 'Daily fleet summary', desc: 'Daily digest of fleet health metrics and changes', default: true },
                            { label: 'Predictive maintenance alerts', desc: 'AI-generated maintenance recommendations', default: true },
                            { label: 'Weekly degradation report', desc: 'Summary of battery degradation trends', default: false },
                            { label: 'New vehicle onboarding', desc: 'Notifications when new vehicles are added to fleet', default: false },
                        ].map((pref, i) => (
                            <div key={i} className="settings-toggle-row">
                                <div className="settings-toggle-info">
                                    <span className="settings-toggle-label">{pref.label}</span>
                                    <span className="settings-toggle-desc">{pref.desc}</span>
                                </div>
                                <label className="reports-toggle">
                                    <input type="checkbox" defaultChecked={pref.default} />
                                    <span className="reports-toggle-slider" />
                                </label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Alert Thresholds */}
                <div className="card settings-section">
                    <div className="settings-section-header">
                        <ShieldCheck size={20} color="var(--color-critical)" />
                        <h3 className="card-title">Alert Threshold Configuration</h3>
                    </div>
                    <div className="settings-form">
                        {[
                            { label: 'SOH Critical Threshold', unit: '%', default: '75' },
                            { label: 'SOH Warning Threshold', unit: '%', default: '85' },
                            { label: 'Max Temperature Alert', unit: '°C', default: '45' },
                            { label: 'Min SOC Alert', unit: '%', default: '10' },
                            { label: 'Cell Imbalance Threshold', unit: 'mV', default: '30' },
                            { label: 'Resistance Growth Rate Alert', unit: 'mΩ/mo', default: '5' },
                        ].map((t, i) => (
                            <div key={i} className="settings-threshold-row">
                                <label className="settings-label">{t.label}</label>
                                <div className="settings-threshold-input">
                                    <input className="input" type="number" defaultValue={t.default} style={{ width: 100 }} />
                                    <span className="settings-threshold-unit">{t.unit}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Security */}
                <div className="card settings-section">
                    <div className="settings-section-header">
                        <Lock size={20} color="var(--color-info)" />
                        <h3 className="card-title">Security</h3>
                    </div>
                    <div className="settings-form">
                        <div className="settings-form-row">
                            <label className="settings-label">Change Password</label>
                            <input className="input" type="password" placeholder="Current password" />
                        </div>
                        <div className="settings-form-row">
                            <label className="settings-label">New Password</label>
                            <input className="input" type="password" placeholder="New password" />
                        </div>
                        <div className="settings-form-row">
                            <label className="settings-label">Two-Factor Authentication</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                <span className="badge badge-success">Enabled</span>
                                <button className="btn btn-sm btn-secondary">Configure</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Save */}
            <div style={{ marginTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)' }}>
                <button className="btn btn-secondary">Cancel</button>
                <button className="btn btn-primary">
                    <Save size={16} /> Save Changes
                </button>
            </div>
        </div>
    );
}
