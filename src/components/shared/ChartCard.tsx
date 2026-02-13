import { ReactNode } from 'react';
import './ChartCard.css';

interface ChartCardProps {
    title: string;
    subtitle?: string;
    actions?: ReactNode;
    children: ReactNode;
    className?: string;
}

export default function ChartCard({ title, subtitle, actions, children, className = '' }: ChartCardProps) {
    return (
        <div className={`chart-card ${className}`}>
            <div className="chart-card-header">
                <div className="chart-card-header-left">
                    <h3 className="chart-card-title">{title}</h3>
                    {subtitle && <p className="chart-card-subtitle">{subtitle}</p>}
                </div>
                {actions && <div className="chart-card-actions">{actions}</div>}
            </div>
            <div className="chart-card-body">{children}</div>
        </div>
    );
}
