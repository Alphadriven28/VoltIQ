import { Search, Bell, Menu, ChevronDown } from 'lucide-react';
import './TopBar.css';

interface TopBarProps {
    onMenuClick: () => void;
}

export default function TopBar({ onMenuClick }: TopBarProps) {
    return (
        <header className="topbar">
            <div className="topbar-left">
                <button className="topbar-hamburger" onClick={onMenuClick}>
                    <Menu size={20} />
                </button>

                <div className="topbar-selectors">
                    <select className="topbar-select" defaultValue="all-depots">
                        <option value="all-depots">All Depots</option>
                        <option value="sf">San Francisco Hub</option>
                        <option value="la">LA Metro Center</option>
                        <option value="chi">Chicago Depot</option>
                        <option value="nyc">NYC Fleet Yard</option>
                        <option value="aus">Austin Station</option>
                    </select>

                    <input
                        type="date"
                        className="topbar-date-input"
                        defaultValue="2026-02-13"
                    />
                </div>
            </div>

            <div className="topbar-right">
                <div className="topbar-search">
                    <Search size={16} className="topbar-search-icon" />
                    <input
                        type="text"
                        className="topbar-search-input"
                        placeholder="Search vehicle ID..."
                    />
                </div>

                <div className="topbar-divider" />

                <button className="topbar-icon-btn">
                    <Bell size={20} />
                    <span className="topbar-notification-badge" />
                </button>

                <div className="topbar-divider" />

                <div className="topbar-avatar">
                    <div className="topbar-avatar-img">AK</div>
                    <div className="topbar-avatar-info">
                        <span className="topbar-avatar-name">Aarush K.</span>
                        <span className="topbar-avatar-role">Fleet Admin</span>
                    </div>
                    <ChevronDown size={14} style={{ color: 'var(--color-text-tertiary)' }} />
                </div>
            </div>
        </header>
    );
}
