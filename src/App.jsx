import { useEffect, useState } from "react"
import axios from "axios"

const App = () => {
  const url = 'https://6b08254d58419b87a4393d17.mockapi.io/pizza'
  const [data, setData] = useState([])
  useEffect(() => {
    axios.get(url).then(res => setData(res.data));
  }, [])
  return (
    <div>
      {data.map((pizza) => {
        return <h1>{pizza.name}</h1>
      })}
    </div>
  )
}

export default App 
