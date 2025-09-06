import { useCallback, useState } from 'react'
import './App.css'
import Input from './components/Input'
import Display from './components/Display'
import Ref from './components/Ref'

function App() {
  const [data, setData] = useState('')

  const handleChange = useCallback((data: string) => {
    setData(data)
  }, [])


  return (
    <div>
      <Input onChange={handleChange} />
      <Display data={data} />
      <Ref />
    </div>
  )
}

export default App
