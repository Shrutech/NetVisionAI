import {
  AreaChart,
  Area,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'
import './PacketChart.css'

export default function PacketChart({ data }) {
  return (
    <section className="chart-card">
      <div className="panel-header">
        <div>
          <h2>Network Throughput</h2>
          <span>Mbps · last 1h</span>
        </div>
      </div>
      <div className="rechart-wrapper">
        <ResponsiveContainer width="100%" height={380}>
          <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="ingressGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3ee1ff" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#3ee1ff" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="egressGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f8bff" stopOpacity={0.32} />
                <stop offset="100%" stopColor="#4f8bff" stopOpacity={0.04} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} strokeDasharray="3 8" />
            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#7e97b8', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#7e97b8', fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                background: 'rgba(7, 15, 29, 0.96)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 16,
                color: '#eef6ff',
              }}
              labelStyle={{ color: '#a2caff' }}
              formatter={(value) => [`${value} Mbps`, '']}
            />
            <Area type="monotone" dataKey="egress" stroke="#4f8bff" strokeWidth={3} fill="url(#egressGradient)" data-testid="egress-area" />
            <Area type="monotone" dataKey="ingress" stroke="#3ee1ff" strokeWidth={3} fill="url(#ingressGradient)" data-testid="ingress-area" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
