import { useState, useMemo } from 'react';
import {
    ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer,
    CartesianGrid, LineChart, Line, Legend, BarChart, Bar,
} from 'recharts';
import ChartCard from '../components/shared/ChartCard';
import StatusBadge from '../components/shared/StatusBadge';
import { vehicles, sohVsMileage, resistanceComparison } from '../data/mockData';
import './FleetHealth.css';

const chemistryColors = { LFP: '#2563EB', NMC: '#8B5CF6' };
const lineColors = ['#2563EB', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#14B8A6', '#F97316'];

export default function FleetHealth() {
    const [chemFilter, setChemFilter] = useState<string>('All');
    const [depotFilter, setDepotFilter] = useState<string>('All');

    const filteredScatter = useMemo(() => {
        return sohVsMileage.filter(v => {
            if (chemFilter !== 'All' && v.chemistry !== chemFilter) return false;
            if (depotFilter !== 'All' && v.depot !== depotFilter) return false;
            return true;
        });
    }, [chemFilter, depotFilter]);

    const rankedVehicles = useMemo(() => {
        const sorted = [...vehicles].sort((a, b) => b.soh - a.soh);
        return { best: sorted.slice(0, 5), worst: sorted.slice(-5).reverse() };
    }, []);

    // Fast charging vs SOH correlation data
    const usageCorrelation = vehicles.slice(0, 20).map(v => ({
        id: v.id,
        fastChargePct: Math.round(Math.random() * 80 + 10),
        soh: v.soh,
        tempExposure: v.maxTemp,
    }));

    return (
        <div className="page">
            <div className="page-header">
                <h1 className="page-title">Fleet Health</h1>
                <p className="page-subtitle">Comparative battery performance analysis across your fleet</p>
            </div>

            {/* Filter Bar */}
            <div className="fleet-filters card" style={{ marginBottom: 'var(--space-6)' }}>
                <div className="fleet-filters-row">
                    <div className="fleet-filter-group">
                        <label className="fleet-filter-label">Chemistry</label>
                        <select className="input select" value={chemFilter} onChange={e => setChemFilter(e.target.value)}>
                            <option value="All">All Types</option>
                            <option value="LFP">LFP</option>
                            <option value="NMC">NMC</option>
                        </select>
                    </div>
                    <div className="fleet-filter-group">
                        <label className="fleet-filter-label">Depot</label>
                        <select className="input select" value={depotFilter} onChange={e => setDepotFilter(e.target.value)}>
                            <option value="All">All Depots</option>
                            <option value="San Francisco Hub">San Francisco Hub</option>
                            <option value="LA Metro Center">LA Metro Center</option>
                            <option value="Chicago Depot">Chicago Depot</option>
                            <option value="NYC Fleet Yard">NYC Fleet Yard</option>
                            <option value="Austin Station">Austin Station</option>
                        </select>
                    </div>
                    <div className="fleet-filter-group">
                        <label className="fleet-filter-label">Usage Intensity</label>
                        <select className="input select">
                            <option>All Ranges</option>
                            <option>High (&gt;150km/day)</option>
                            <option>Medium (80-150km/day)</option>
                            <option>Low (&lt;80km/day)</option>
                        </select>
                    </div>
                    <div className="fleet-filter-group">
                        <label className="fleet-filter-label">Vehicle Age</label>
                        <select className="input select">
                            <option>All Ages</option>
                            <option>&lt; 1 year</option>
                            <option>1-2 years</option>
                            <option>2-3 years</option>
                            <option>&gt; 3 years</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-2" style={{ marginBottom: 'var(--space-6)' }}>
                <ChartCard title="SOH vs Mileage" subtitle="Detect abnormal degradation patterns">
                    <ResponsiveContainer width="100%" height={320}>
                        <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                            <XAxis
                                dataKey="mileage"
                                type="number"
                                tick={{ fontSize: 11, fill: '#94A3B8' }}
                                axisLine={false}
                                tickLine={false}
                                name="Mileage (km)"
                                tickFormatter={v => `${(v / 1000).toFixed(0)}k`}
                            />
                            <YAxis
                                dataKey="soh"
                                type="number"
                                domain={[65, 100]}
                                tick={{ fontSize: 11, fill: '#94A3B8' }}
                                axisLine={false}
                                tickLine={false}
                                name="SOH %"
                            />
                            <Tooltip
                                contentStyle={{
                                    background: '#0F172A', border: 'none', borderRadius: 8, color: '#F8FAFC', fontSize: 12,
                                }}
                                formatter={(value: number, name: string) => [
                                    name === 'soh' ? `${value}%` : `${value.toLocaleString()} km`,
                                    name === 'soh' ? 'SOH' : 'Mileage'
                                ]}
                            />
                            {chemFilter === 'All' ? (
                                <>
                                    <Scatter
                                        data={filteredScatter.filter(v => v.chemistry === 'LFP')}
                                        fill={chemistryColors.LFP}
                                        name="LFP"
                                        opacity={0.7}
                                    />
                                    <Scatter
                                        data={filteredScatter.filter(v => v.chemistry === 'NMC')}
                                        fill={chemistryColors.NMC}
                                        name="NMC"
                                        opacity={0.7}
                                    />
                                </>
                            ) : (
                                <Scatter
                                    data={filteredScatter}
                                    fill={chemistryColors[chemFilter as keyof typeof chemistryColors] || '#2563EB'}
                                    name={chemFilter}
                                    opacity={0.7}
                                />
                            )}
                            <Legend wrapperStyle={{ fontSize: 12 }} />
                        </ScatterChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Internal Resistance Growth" subtitle="Multi-vehicle resistance trend comparison">
                    <ResponsiveContainer width="100%" height={320}>
                        <LineChart>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                            <XAxis
                                dataKey="timestamp"
                                type="category"
                                tick={{ fontSize: 10, fill: '#94A3B8' }}
                                axisLine={false}
                                tickLine={false}
                                allowDuplicatedCategory={false}
                                tickFormatter={(v) => v.substring(5)}
                            />
                            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    background: '#0F172A', border: 'none', borderRadius: 8, color: '#F8FAFC', fontSize: 12,
                                }}
                            />
                            {resistanceComparison.map((vehicle, idx) => (
                                <Line
                                    key={vehicle.id}
                                    data={vehicle.data}
                                    dataKey="value"
                                    stroke={lineColors[idx]}
                                    strokeWidth={2}
                                    dot={false}
                                    name={vehicle.id}
                                    type="monotone"
                                />
                            ))}
                            <Legend wrapperStyle={{ fontSize: 11 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* Usage vs Degradation */}
            <div className="grid grid-2" style={{ marginBottom: 'var(--space-6)' }}>
                <ChartCard title="Fast Charging vs SOH Impact" subtitle="Correlation between DC fast charge usage and health">
                    <ResponsiveContainer width="100%" height={280}>
                        <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                            <XAxis dataKey="fastChargePct" type="number" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} name="Fast Charge %" />
                            <YAxis dataKey="soh" type="number" domain={[65, 100]} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} name="SOH %" />
                            <Tooltip
                                contentStyle={{ background: '#0F172A', border: 'none', borderRadius: 8, color: '#F8FAFC', fontSize: 12 }}
                            />
                            <Scatter data={usageCorrelation} fill="#F59E0B" opacity={0.7} />
                        </ScatterChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Temperature Exposure vs SOH" subtitle="Thermal stress impact on battery health">
                    <ResponsiveContainer width="100%" height={280}>
                        <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                            <XAxis dataKey="tempExposure" type="number" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} name="Max Temp °C" />
                            <YAxis dataKey="soh" type="number" domain={[65, 100]} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} name="SOH %" />
                            <Tooltip
                                contentStyle={{ background: '#0F172A', border: 'none', borderRadius: 8, color: '#F8FAFC', fontSize: 12 }}
                            />
                            <Scatter data={usageCorrelation} fill="#EF4444" opacity={0.7} />
                        </ScatterChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* Vehicle Rankings */}
            <div className="grid grid-2">
                <ChartCard title="🏆 Top Performing Batteries" subtitle="Highest SOH in fleet">
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Rank</th>
                                    <th>Vehicle ID</th>
                                    <th>Chemistry</th>
                                    <th>SOH</th>
                                    <th>Mileage</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rankedVehicles.best.map((v, i) => (
                                    <tr key={v.id}>
                                        <td style={{ fontWeight: 700, color: 'var(--color-success)' }}>#{i + 1}</td>
                                        <td style={{ fontWeight: 600 }}>{v.id}</td>
                                        <td><StatusBadge status={v.chemistry === 'LFP' ? 'Info' : 'Medium'} /></td>
                                        <td style={{ fontWeight: 600, color: 'var(--color-success)' }}>{v.soh}%</td>
                                        <td>{v.mileage.toLocaleString()} km</td>
                                        <td><StatusBadge status={v.status} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </ChartCard>

                <ChartCard title="⚠️ Lowest Performing Batteries" subtitle="Batteries needing attention">
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Rank</th>
                                    <th>Vehicle ID</th>
                                    <th>Chemistry</th>
                                    <th>SOH</th>
                                    <th>Risk Score</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rankedVehicles.worst.map((v, i) => (
                                    <tr key={v.id}>
                                        <td style={{ fontWeight: 700, color: 'var(--color-critical)' }}>#{vehicles.length - i}</td>
                                        <td style={{ fontWeight: 600 }}>{v.id}</td>
                                        <td><StatusBadge status={v.chemistry === 'LFP' ? 'Info' : 'Medium'} /></td>
                                        <td style={{ fontWeight: 600, color: 'var(--color-critical)' }}>{v.soh}%</td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                                <div style={{ width: 50, height: 5, background: '#F1F5F9', borderRadius: 3, overflow: 'hidden' }}>
                                                    <div style={{ width: `${v.riskScore}%`, height: '100%', background: 'var(--color-critical)', borderRadius: 3 }} />
                                                </div>
                                                <span style={{ fontSize: 12, fontWeight: 600 }}>{v.riskScore}</span>
                                            </div>
                                        </td>
                                        <td><StatusBadge status={v.riskStatus} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </ChartCard>
            </div>
        </div>
    );
}
