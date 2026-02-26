import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'
export const FundingProvider = createContext(null);
const FundingContex = ({children}) => {
  const [fundtable,SetFundtable] = useState([])
  useEffect(()=>{
    FundingAPI()
  },[])
  const FundingAPI = async () =>{
    const resultAPI = await axios.get('https://fullstack-gr7o.onrender.com/funding')
    SetFundtable(resultAPI.data)
  }
  return (
    <>
      <FundingProvider.Provider value={{fundtable}}>
        {children}
      </FundingProvider.Provider>
    </>
  )
}

export default FundingContex



