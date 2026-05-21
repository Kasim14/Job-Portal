import { getApplications } from '@/api/apiApplications'
import useFetch from '@/hooks/useFetch'
import { useUser } from '@clerk/clerk-react'
import React, { useEffect } from 'react'
import { BarLoader } from 'react-spinners'
import ApplicationCard from './ApplicationCard'

const CreatedApplications = () => {
    // const {isLoading,user} = useUser()
    // by gpt

    const {isLoaded,user} = useUser()
    // by gpt

    const{
    loading: loadingApplications,
    data:applications,
    fn:fnApplications
    } = useFetch(getApplications,{
    user_id:user?.id
    })

    // useEffect(()=>{
    //     fnApplications()
    // },[])

    useEffect(()=>{
        if(isLoaded){
            fnApplications()
        }
    },[isLoaded])
    
    if(loadingApplications){
        return <BarLoader className="mb-4 w-full" />
    }

  return (
    <div className="flex flex-col gap-2">
        {applications?.map((application)=>{
              return <ApplicationCard key={application.id} application={application} isCandidate/>
        })}
    </div>
  )
}

export default CreatedApplications
