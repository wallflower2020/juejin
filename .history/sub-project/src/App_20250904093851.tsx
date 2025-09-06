import { useCallback, useState } from 'react'
import './App.css'
import Input from './components/Input'
import Display from './components/Display'
import Ref from './components/Ref'
import Ref2 from './components/Ref2'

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
      <Ref2 />
    </div>
  )
}

export default App
