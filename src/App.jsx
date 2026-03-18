import React from 'react'
import Card from './Card'


export default function App() {
  return (
    <div className="min-h-screen flex gap-6 justify-center items-center bg-gray-100">
      <Card zoom={2.1} />
      <Card zoom={2.2} />
      <Card zoom={2.4} />
      
    </div>
  )
}
