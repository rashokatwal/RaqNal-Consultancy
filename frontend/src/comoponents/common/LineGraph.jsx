import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const LineGraph = ({ data, width, height, title }) => {
    const data1 = [
        { name: 'Jan', applications: 30 },
        { name: 'Feb', applications: 45 },
        { name: 'Mar', applications: 20 },
        { name: 'Apr', applications: 100 },
        { name: 'May', applications: null },
        { name: 'Jun', applications: null },
        { name: 'Jul', applications: null },
        { name: 'Aug', applications: null },
        { name: 'Sep', applications: null },
        { name: 'Oct', applications: null },
        { name: 'Nov', applications: null },
        { name: 'Dec', applications: null },
    ];
    return (
        <div className='shadow-sm p-5 pl-0'>
            <h2 className="text-md font-semibold mb-5 ml-5 text-(--secondary-color)">{title}</h2>
            <LineChart width={600} height={200} data={data1}>
                <XAxis dataKey="name" fontSize={10}/>
                <YAxis fontSize={10} />
                <Tooltip wrapperStyle={{ backgroundColor: '#ccc', fontSize: 15 }} />
                <CartesianGrid strokeDasharray="1 1" />
                <Line type="monotone" dataKey="applications" stroke="#8884d8" />
            </LineChart>
        </div>
    )
}

export default LineGraph;