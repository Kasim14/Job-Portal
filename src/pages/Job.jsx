import { getSingleJob, updateHiringStatus } from '@/api/apiJobs'
import useFetch from '@/hooks/useFetch'
import { useUser } from '@clerk/clerk-react'
import {
  Briefcase,
  MapPin,
  Building2,
  Users
} from 'lucide-react'

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { BarLoader } from 'react-spinners'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import MDEditor from "@uiw/react-md-editor"
import ApplyJob from '@/components/apply-job'
import ApplicationCard from '@/components/ApplicationCard'

const Job = () => {

  const { isLoaded, user } = useUser()
  const { id } = useParams()

  const {
    fn: funSingleJob,
    data: dataSingleJob,
    loading: loadingJob,
  } = useFetch(getSingleJob, {
    job_id: id
  })

  const {
    loading: loadingHiringStatus,
    fn: fnHiringStatus,
  } = useFetch(updateHiringStatus, {
    job_id: id
  })

  const handleStatusChange = (value) => {

    const isOpen = value === "open"

    fnHiringStatus(isOpen).then(() => {
      funSingleJob()
    })
  }

  useEffect(() => {
    if (isLoaded) funSingleJob()
  }, [isLoaded])

  if (!isLoaded || loadingJob) {
    return (
      <BarLoader
        className='mb-4'
        width={"100%"}
        color="orange"
      />
    )
  }

  return (
    <div className='min-h-screen text-white px-4 py-10 md:px-10'>

      {/* TOP CARD */}

      <div className='bg-[#081028] border border-gray-800 rounded-3xl p-8 shadow-2xl'>

        <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-8'>

          {/* LEFT */}

          <div className='flex flex-col gap-5'>

            <div className='flex items-center gap-4'>
              <img
                src={dataSingleJob?.company?.logo_url}
                className="h-16 w-16 rounded-xl object-cover bg-white p-2"
                alt={dataSingleJob?.title}
              />

              <div>
                <h1 className='text-4xl md:text-6xl font-extrabold'>
                  {dataSingleJob?.title}
                </h1>

                <div className='flex items-center gap-2 text-gray-300 mt-2'>
                  <Building2 size={18} />
                  <span>{dataSingleJob?.company?.name}</span>
                </div>
              </div>
            </div>

            {/* INFO ROW */}

            <div className='flex flex-wrap gap-6 text-gray-300 mt-2'>

              <div className='flex items-center gap-2'>
                <MapPin size={18} />
                {dataSingleJob?.location}
              </div>

              <div className='flex items-center gap-2'>
                <Users size={18} />
                {dataSingleJob?.applications?.length} Applicants
              </div>

              <div className='flex items-center gap-2'>
                <Briefcase size={18} />

                {dataSingleJob?.isOpen ? (
                  <span className='text-green-400 font-semibold'>
                    Hiring Open
                  </span>
                ) : (
                  <span className='text-red-400 font-semibold'>
                    Hiring Closed
                  </span>
                )}
              </div>

            </div>

          </div>

          {/* RIGHT */}
          {/* {!loadingHiringStatus && < BarLoader width={"100%"} color="orange"/>} */}

          {
            dataSingleJob?.recruiter_id === user?.id && (

              <div className='w-full md:w-[250px]'>

                <Select
                  onValueChange={handleStatusChange}
                >

                  <SelectTrigger
                    className={`border-none text-white font-bold ${
                      dataSingleJob?.isOpen
                        ? "bg-green-600"
                        : "bg-red-600"
                    }`}
                  >

                    <SelectValue
                      placeholder={
                        dataSingleJob?.isOpen
                          ? "Hiring Open"
                          : "Hiring Closed"
                      }
                    />

                  </SelectTrigger>

                  <SelectContent className="bg-[#081028] text-white border border-gray-700">

                    <SelectItem value="open">
                      Open
                    </SelectItem>

                    <SelectItem value="closed">
                      Closed
                    </SelectItem>

                  </SelectContent>

                </Select>

              </div>
            )
          }

        </div>
      </div>

      {/* ABOUT */}

      <div className='mt-10 bg-[#081028] border border-gray-800 rounded-3xl p-8 shadow-xl'>

        <h2 className='text-3xl font-bold mb-5 text-orange-500'>
          About the Job
        </h2>

        <p className='text-gray-300 leading-8 text-lg'>
          {dataSingleJob?.description}
        </p>

      </div>

      {/* REQUIREMENTS */}

      <div className='mt-10 bg-[#081028] border border-gray-800 rounded-3xl p-8 shadow-xl'>

        <h2 className='text-3xl font-bold mb-5 text-orange-500'>
          Requirements
        </h2>

        <div data-color-mode="dark">

          <MDEditor.Markdown
            source={dataSingleJob?.requirements}
            className="bg-transparent text-white"
          />

        </div>

      </div>



      {/* {Render Applications} */}
      {dataSingleJob?.recruiter_id !== user?.id && 
      <ApplyJob
      job={dataSingleJob}
      user={user}
      fetchJob={funSingleJob}
      applied = {dataSingleJob?.applications?.find((ap)=>ap.candidate_id === user.id)}
      />
      }

      {
        dataSingleJob?.applications?.length > 0 && dataSingleJob?.recruiter_id === user?.id && (

          <div className="flex flex-col gap-2 mt-4">

            <h2 className="text-xl sm:text-3xl font-extrabold bg-blue-950 rounded-sm text-center p-2">Applications</h2>
            {dataSingleJob?.applications.map((application)=>{
              return <ApplicationCard key={application.id} application={application}/>
            })}


          </div>

        )
      }

      
    </div>
  )
}

export default Job