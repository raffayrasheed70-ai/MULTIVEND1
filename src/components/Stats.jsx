import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer} from 'recharts'
export default function Stats({cards,data}){return <><div className="stats">{cards.map(([k,v])=><div key={k}><span>{k}</span><strong>{v}</strong></div>)}</div>
 <ResponsiveContainer height={240}><BarChart data={data}><XAxis dataKey="name" fontSize={12}/><YAxis fontSize={12}/><Tooltip/><Bar dataKey="sales" fill="#f4510b"/></BarChart></ResponsiveContainer></>}
