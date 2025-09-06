import { useCallback, useState } from 'react'
import './App.css'
import Input from './components/Input'
import Display from './components/Display'
import Ref from './components/Ref'
import Ref2 from './components/Ref2'
// import { NormalLogger } from './functions/single-nor'
// import { SingleLogger } from './functions/single-sing'

function App() {
  const [data, setData] = useState('')

  const handleChange = useCallback((data: string) => {
    setData(data)
  }, [])

  // 单例模式验证
  // const logger1 = new NormalLogger()
  // const logger2 = new NormalLogger()

  // console.log("111",logger1, logger2)
  // console.log("222",logger1 === logger2)

  // const logger3 = new SingleLogger()
  // const logger4 = new SingleLogger()

  // console.log("333",logger3, logger4)
  // console.log("444",logger3 === logger4)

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
