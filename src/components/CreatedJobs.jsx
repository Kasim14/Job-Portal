import { getMyJobs } from '@/api/apiJobs'
import useFetch from '@/hooks/useFetch'
import { useUser } from '@clerk/clerk-react'
import React, { useEffect } from 'react'
import { BarLoader } from 'react-spinners'
import JobCrd from './JobCrd'

const CreatedJobs = () => {

  const {user} = useUser()
  const{
    loading:loadingCreatedJobs,
    data:createdJobs,
    fn:fnCreatedJobs
  } = useFetch(getMyJobs,{
    recruiter_id: user.id
  });

  useEffect(()=>{
    if(user?.id){
      fnCreatedJobs()
    }
  },[user])

  if(loadingCreatedJobs){
    return <BarLoader width={"100%"}  color="yellow"/>
  }

  return (
    <div>
      <div className='mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {createdJobs?.length ? (
            createdJobs.map((job,index)=>{
              // return <JobCard key={job.id} job={job}></JobCard>
              return <JobCrd key={job.id} job={job} isMyJob onJobSaved={fnCreatedJobs}
              />
            })
          ) : 
          (<div>
          No Jobs Found
          </div>)
          
          }
        </div> 
    </div>
  )
}

export default CreatedJobs
