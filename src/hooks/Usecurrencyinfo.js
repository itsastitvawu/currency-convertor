import { useEffect,useState} from "react"

function UseCurrencyInfo(currency) {

    const [data,setdata] = useState({})

    //what we want is when this hook get load or someone call this hook then this should work not everytime when ever  the component is getting render
    useEffect(() => {

       fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
       .then((res) => res.json())
       .then((res) => setdata(res[currency]))
    

    },[currency])

    return data
}

export default UseCurrencyInfo;