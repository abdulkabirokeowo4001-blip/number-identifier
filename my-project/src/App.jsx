import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [phoneNumber, setPhoneNumber] = useState('')
  const network = [
    {
      name : 'MTN',
      prefixes : ["0803","0806", "0810", "0813", '0814', "0816", "0706", "0903", "0906", "0913", "0916"]  
    },
    {
      name: "Airtel",
      prefixes:["0802", "0808", "0701", "0708", "0812", "0901", "0902", "0904", "0907"]
    },
    {
      name: "Glo",
      prefixes: ["0805", "0807", "0811", "0815", "0905", "0915"]
    },
  ];

  const submit = ()=>{
    if(!phoneNumber){
      alert('Please enter phone number')
      
    
      return
    }

      //get first 4 digits of the number and alert it
    let Num = phoneNumber.slice(0, 4)
   // i want to check the num in my network
   for(let i = 0; i <= network.length - 1; i++){
    const prefixes = network[i].prefixes
  
    const isNumExists = prefixes.find((item)=> item === Num )
    
    if(isNumExists){
      const networkName = network[i].name
      // console.log('this number is ' + networkName)
         
      break
    }
   }
     
    
  }


  return (
  <div className='background'>
    <section className='container'>
       <div className='screen'>
        <h1>{phoneNumber}</h1>
       </div>
        <div className='keyBoard'>
          <input onChange={(e)=> setPhoneNumber(e.target.value)}  type="numbers" />
        </div>
         <div className='btn'>
           <button onClick={submit}>Enter</button>
         </div>
    </section>

  </div>
  )
}

export default App
