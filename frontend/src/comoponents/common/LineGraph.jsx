import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const LineGraph = ({ data, width, height, title }) => {
    const data1 = [
        { name: 'Jan', applicationsReceived: 30, applicationsApproved: 20 },
        { name: 'Feb', applicationsReceived: 45, applicationsApproved: 30 },
        { name: 'Mar', applicationsReceived: 20, applicationsApproved: 20 },
        { name: 'Apr', applicationsReceived: 100, applicationsApproved: 50 },
        { name: 'May', applicationsReceived: null, applicationsApproved: null },
        { name: 'Jun', applicationsReceived: null, applicationsApproved: null },
        { name: 'Jul', applicationsReceived: null, applicationsApproved: null },
        { name: 'Aug', applicationsReceived: null, applicationsApproved: null },
        { name: 'Sep', applicationsReceived: null, applicationsApproved: null },
        { name: 'Oct', applicationsReceived: null, applicationsApproved: null },
        { name: 'Nov', applicationsReceived: null, applicationsApproved: null },
        { name: 'Dec', applicationsReceived: null, applicationsApproved: null },
    ];
    return (
        <div className='shadow-sm p-5 pl-0 rounded-md bg-white'>
            <h2 className="text-md font-semibold mb-5 ml-5 text-(--secondary-color)">{title}</h2>
            <LineChart width={width} height={height} data={data1}>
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