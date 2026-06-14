import React from 'react'
import { Bar, BarChart, XAxis, YAxis } from 'recharts'

const Charts = ({singleData}) => {
  return (
    <BarChart height={300} width={600} data={singleData.ratings} layout='vertical' >
      <XAxis type='number'></XAxis>
      <YAxis
      dataKey="name"
      type='category'
      ></YAxis>
      <Bar dataKey='count' fill='#f97316'></Bar>
    </BarChart>
  )
}

export default Charts