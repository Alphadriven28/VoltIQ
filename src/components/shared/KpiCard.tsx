import { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import './KpiCard.css';

interface KpiCardProps {
    label: string;
    value: string | number;
    unit?: string;
    trend?: { direction: 'up' | 'down'; value: string };
    sparklineData?: number[];
    accentColor: string;
    icon: ReactNode;
    iconBg: string;
}

export default function KpiCard({
    label,
    value,
    unit,
    trend,
    sparklineData,
    accentColor,
    icon,
    iconBg,
}: KpiCardProps) {
    const chartData = sparklineData?.map((v, i) => ({ i, v })) || [];

    return (
        <div className="kpi-card">
            <div className="kpi-card-accent" style={{ background: accentColor }} />

            <div className="kpi-card-header">
                <span className="kpi-card-label">{label}</span>
                <div className="kpi-card-icon" style={{ background: iconBg }}>
                    {icon}
                </div>
            </div>

            <div className="kpi-card-body">
                <div>
                    <span className="kpi-card-value">{value}</span>
                    {unit && <span className="kpi-card-unit">{unit}</span>}
                </div>

                {sparklineData && sparklineData.length > 0 && (
                    <div className="kpi-card-sparkline">
                        <ResponsiveContainer width={80} height={36}>
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id={`spark-${label.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor={accentColor} stopOpacity={0.3} />
                                        <stop offset="100%" stopColor={accentColor} stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Area
                                    type="monotone"
                                    dataKey="v"
                                    stroke={accentColor}
                                    strokeWidth={2}
                                    fill={`url(#spark-${label.replace(/\s/g, '')})`}
                                    dot={false}
                                    isAnimationActive={true}
                                    animationDuration={800}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>

            {trend && (
                <div className="kpi-card-footer">
                    <span className={`kpi-card-trend ${trend.direction}`}>
                        {trend.direction === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {trend.value.split(' ')[0]}
                    </span>
                    <span className="kpi-card-trend-label">
                        {trend.value.split(' ').slice(1).join(' ')}
                    </span>
                </div>
            )}
        </div>
    );
}
