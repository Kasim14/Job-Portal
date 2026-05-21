import { getSavedJobs } from '@/api/apiJobs'
import JobCrd from '@/components/JobCrd'
import useFetch from '@/hooks/useFetch'
import { useUser } from '@clerk/clerk-react'
import React, { useEffect } from 'react'
import { BarLoader } from 'react-spinners'

const SavedJobs = () => {

  const {isLoaded,user} = useUser()

  


  const {
    loading:loadingSaveJobs,
    data:savedJobs,
    fn:fnSavedJobs
  } = useFetch(getSavedJobs)

  


  useEffect(()=>{
    if(isLoaded) fnSavedJobs()
  },[isLoaded])


  // by gpt

  if(!isLoaded || loadingSaveJobs){
    return <BarLoader width={"100%"} className="mb-4" color="orange"/>
  }


  return (
    <div>
      <h1>Saved Jobs</h1>
      {loadingSaveJobs === false && (
        <div className='mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {savedJobs?.length ? (
            savedJobs.map((saved,index)=>{
              // return <JobCard key={job.id} job={job}></JobCard>
              return <JobCrd key={saved.id} job={saved?.job} savedInit={true} onJobSaved={fnSavedJobs}/>
            })
          ) : 
          (<div>
          No Saved Jobs Found
          </div>)
          
          }
        </div>
      )}
    </div>
  )
}

export default SavedJobs
