
import axios from 'axios';
import { createContext, useEffect, useState } from 'react'

export const SuccessCreate =createContext(null)

const SucessContext = ({children}) => {
  const [success,SetSuccess] = useState([])
  useEffect(()=>{
    successAPI()
  },[])
  const successAPI = async () =>{
    const resultAPI = await axios.get('https://fullstack-gr7o.onrender.com/success')
    SetSuccess(resultAPI.data)
  }
  return (
    <>
    <SuccessCreate.Provider value={{success}}>
        {children}
    </SuccessCreate.Provider>
      
    </>
  )
}

export default SucessContext


