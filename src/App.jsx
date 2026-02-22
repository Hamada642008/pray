import { useEffect , useState} from "react"
import Prayer from "./componet/prayer"
function App() {
  let [time,settime] = useState({})
  let [city,setcity] = useState('Cairo')
  let date = `${new Date().getDate()}-${(new Date().getMonth())+1}-${new Date().getFullYear()}`
  let prayerlocation = [
    {name : 'القاهرة', value: 'Cairo'},
    {name : 'السويس', value: 'Suez'},
    {name : 'الجيزه', value: 'Giza'},
    {name : 'الاسكندرية', value: 'Alexandria'},
  ]
  useEffect(()=>{
    let fetchtimeprayer = async()=>{
      try {
        let response = await fetch(`https://api.aladhan.com/v1/timingsByCity/${date}?city=Eg&country=${city}`)
        let data = await response.json()
        settime(data.data.timings)
      } catch(error){
        console.error(error);
      }
    }
    fetchtimeprayer()
  })
  return (
    <>
      <div className="container">
        <div className="child">
          <div className="selection_date">
            <div className="selection">
              <h3>المدينة</h3>
              <select name="" id="" onChange={(e)=>{setcity(e.target.value)}}>
                {prayerlocation.map((item)=>(
                  <option key={item.value} value={item.value}>{item.name}</option>
                ))}
              </select>
            </div>
            <div className="date">
              <h3>التاريخ</h3>
              <p>{date}</p>
            </div>
          </div>
          <hr />
          <div>
            <Prayer name="الفجر" time={time.Fajr}/>
            <Prayer name="الظهر" time={time.Dhuhr}/>
            <Prayer name="العصر" time={time.Asr}/>
            <Prayer name="المغرب" time={time.Maghrib}/>
            <Prayer name="العشاء" time={time.Isha}/>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
