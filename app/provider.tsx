"use client"
import React, { use, useEffect, useState } from 'react'
import axios from 'axios'
import { userDetailContext } from '@/context/userDetailContext'

const provider = ({children}:any) => {


   const [userDetail,setUserDetail] = useState();

  useEffect(()=>{
    createNewUser();
  },[])
  const createNewUser = async ()=>{
    const result = await axios.post('/api/user',{});
    console.log(result);
    setUserDetail(result?.data);
  }
  return (
    <userDetailContext.Provider  value={{userDetail,setUserDetail}}>
    <div>{children}</div>
    </userDetailContext.Provider>
        
  )
}

export default provider