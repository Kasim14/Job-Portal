import CreatedApplications from '@/components/CreatedApplications'
import CreatedJobs from '@/components/CreatedJobs'
import { useUser } from '@clerk/clerk-react'
import React from 'react'
import { BarLoader } from 'react-spinners'

const MyJob = () => {

  const {user,isLoaded} = useUser()

  if(!isLoaded){
    return <BarLoader width={"100%"}/>
  }

  return (
    <div>
      <h1>
        {user?.unsafeMetadata?.role == "candidate" ? "My Applications" : "My Jobs"}
      </h1>

      {user?.unsafeMetadata?.role == "candidate" ? <CreatedApplications /> : <CreatedJobs />}



    </div>
  )
}

export default MyJob
