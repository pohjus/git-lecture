import { useState, useEffect } from 'react'
import './App.css'

function App() {
  let [customers, setCustomers] = useState([])
  // when our component is ready then do...
  useEffect(() => {
    async function load() {
      // http://localhost:3000/api/customers
      let hr = await fetch("/api/customers")
      let data = await hr.json()
      setCustomers(data)
    }
    load()
  }, [])

  return <ul>{
    customers.map(customer => 
          <li id={customer.id}>{customer.name}</li>)
  }</ul>
}

export default App
