import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const LineGraph = ({ data, width, height, title }) => {
    return (
        <div className='shadow-sm p-5 pl-0 rounded-md bg-white'>
            <h2 className="text-md font-semibold mb-5 ml-5 text-(--secondary-color)">{title}</h2>
            <LineChart width={width} height={height} data={data}>
                <XAxis dataKey="name" fontSize={10} stroke=""/>
                <YAxis fontSize={10} stroke="" />
                <Tooltip wrapperStyle={{ backgroundColor: '#ccc', fontSize: 13 }} />
                <CartesianGrid strokeDasharray="1 1" />
                <Line type="monotone" dataKey="applicationsReceived" stroke="#3598DB" isAnimationActive={true} animationBegin={500} animationDuration={1500} />
                <Line type="monotone" dataKey="applicationsApproved" stroke="#0E2E50" isAnimationActive={true} animationBegin={500} animationDuration={1500} />
            </LineChart>    
        </div>
    )
}

export default LineGraph;