import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

const BarGraph  = ({data1, width, height, title}) => {
  const data = [
    { name: 'Mon', applications: 2 },
    { name: 'Tue', applications: 5 },
    { name: 'Wed', applications: 1 },
    { name: 'Thu', applications: 10 },
    { name: 'Fri', applications: 2 },
    { name: 'Sat', applications: 6 },
    { name: 'Sun', applications: 3 }
  ];

  return (
    <div className='shadow-sm p-5 pl-0 rounded-md bg-white'>
      <h2 className="text-md font-semibold mb-5 ml-5 text-(--secondary-color)">{title}</h2>
      <BarChart width={width} height={height} data={data}>
        <XAxis dataKey="name" stroke="" fontSize={10} />
        <YAxis stroke="" fontSize={10} />
        <Tooltip wrapperStyle={{fontSize: 13, backgroundColor: '#ccc' }} />
        {/* <Legend width={100} wrapperStyle={{ top: 40, right: 20, backgroundColor: '#f5f5f5', border: '1px solid #d5d5d5', borderRadius: 3, lineHeight: '40px' }} /> */}
        <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
        <Bar dataKey="applications" fill="#3598DB" barSize={10} radius={10} isAnimationActive={true} animationBegin={500} animationDuration={1000} />
      </BarChart>
    </div>
  )
}

export default BarGraph;