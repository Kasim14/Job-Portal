import { getCompanies } from '@/api/apiCompanies'
import { getJobs } from '@/api/apiJobs'
import JobCrd from '@/components/JobCrd'
import {Button} from '@/components/ui/button'
import useFetch from '@/hooks/useFetch'
import { useSession, useUser } from '@clerk/clerk-react'
import { Input } from '@base-ui/react'
import React, { useEffect, useState } from 'react'
import { BarLoader } from 'react-spinners'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { State } from 'country-state-city'

const JobListing = () => {

  const [searchQuery,setSearchQuery] = useState("");
  const [location,setLocation] = useState("")
  const [company_id,setCompany_id] = useState("")

  const {isLoaded} = useUser()

  const {
    fn:funJobs,
    data:dataJobs,
    loading:loadingJobs,
    error:error
  } = useFetch(getJobs,{
    location,
    company_id,
    searchQuery
  })
  
  // const {
  //   fn:funCompanies,
  //   data:dataCompanies,
  // } = useFetch(getCompanies)

  const {
  fn:funCompanies,
  data:dataCompanies,
  loading:companiesLoading
} = useFetch(getCompanies)


  useEffect(()=>{
    if(isLoaded)funCompanies()
  },[isLoaded])


  useEffect(()=>{
    if(isLoaded)funJobs()
  },[isLoaded,
    location,
    company_id,
    searchQuery])

  if(!isLoaded){
    return <BarLoader className='mb-4' width={"100%"} color="orange-500"/>
  }

  const handleSearch = (e) =>{
    e.preventDefault();
    let formData = new FormData(e.target)
    const query = formData.get("search-query")
    if(query) setSearchQuery(query)
  }

  const clearFilters = () =>{
    setCompany_id("")
    setLocation("")
    setSearchQuery("")
  }

  return (
    <div className='flex flex-col gap-4'>
      <h1 className='text-center text-6xl text-white sm:text-7xl pb-8 mt-10 font-extrabold'>Latest Jobs</h1>

      {/* Add Filters Here */}
      <form onSubmit={handleSearch} className='flex gap-2 items-center justify-center mb-3'>
        <Input type='text' placeholder='Search Jobs by title...' name="search-query" className="w-full flex-1 px-4 text-lg p-3 border-1 rounded-md"/>
        <Button varient={"outline"} className="bg-orange-500 font-extrabold h-13">Search</Button>
      </form>

      <div className='flex flex-col sm:flex-row gap-2'>

        {/* Location Filter */}
        <Select
          value={location}
          onValueChange={(value) => setLocation(value)}
        >

          <SelectTrigger className="w-full bg-[#081028] text-white border border-gray-600">
            <SelectValue placeholder="Filter by Location" />
          </SelectTrigger>

          <SelectContent className="bg-[#081028] text-white border border-gray-700">

            <SelectGroup>

              {State.getStatesOfCountry("IN").map(({ name }) => (
                <SelectItem
                  key={name}
                  value={name}
                >
                  {name}
                </SelectItem>
              ))}

            </SelectGroup>

          </SelectContent>

        </Select>

        {/* Company Filter */}
        <Select
          value={company_id}
          onValueChange={(value) => setCompany_id(value)}
        >

          <SelectTrigger className="w-full bg-[#081028] text-white border border-gray-600">
            <SelectValue placeholder="Filter by Company" />
          </SelectTrigger>

          <SelectContent className="bg-[#081028] text-white border border-gray-700">

            <SelectGroup>

              {dataCompanies?.map(({ name, id }) => (
                <SelectItem
                  key={id}
                  value={String(id)}
                >
                  {name}
                </SelectItem>
              ))}

            </SelectGroup>

          </SelectContent>

        </Select>

        <Button className="w-full h-8 bg-red-700 hover:bg-red-900" onClick={clearFilters}>Clear Filters</Button>

      </div>



      {loadingJobs && (
        <BarLoader className='mb-4' width={"100%"} color="orange"/>
      )}

      {loadingJobs === false && (
        <div className='mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {dataJobs?.length ? (
            dataJobs.map((job,index)=>{
              // return <JobCard key={job.id} job={job}></JobCard>
              return <JobCrd key={job.id} job={job} savedInit={job?.saved?.length || 0}/>
            })
          ) : 
          (<div>
          No Jobs Found
          </div>)
          
          }
        </div>
      )}

    </div>
  )
}

export default JobListing
