import React from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const data = {
  labels: ['A', 'B', 'C', 'D'],
  datasets: [{ label: 'Grades distribution', data: [12,19,7,3], backgroundColor:'#36a2eb' }]
}

export default function Analytics(){
  return (
    <div className="card">
      <h3>Analytics</h3>
      <Bar data={data} />
    </div>
  )
}
