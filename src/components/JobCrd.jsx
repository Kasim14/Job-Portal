import { useUser } from '@clerk/clerk-react'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter
} from './ui/card'

import { Button } from './ui/button'

import {
  TrashIcon,
  Heart
} from 'lucide-react'
import useFetch from '@/hooks/useFetch'
import { deleteJob, saveJobs } from '@/api/apiJobs'
import { BarLoader } from 'react-spinners'

const JobCrd = ({job,isMyJob = false,savedInit = false,onJobSaved = () => {}}) => {

  const {user} = useUser()

//   const handleSaveJob = async() =>{
//     await fnSavedJob({
//         user_id: user.id,
//         job_id:job.id
//     })
//     onJobSaved()
//   }

    // by gpt
    const handleSaveJob = async () => {

        await fnSavedJob({
            user_id: user.id,
            job_id: job.id
        })

        // instantly toggle UI
        setSaved((prev) => !prev)

        onJobSaved()
    }
    
    // by gpt

    const [saved,setSaved] = useState(Boolean(savedInit))   

//   const {fn:fnSavedJob,data:savedJob,loading:loadingSavedJob} = useFetch(saveJobs,{
//     alreadySaved: saved
//   })
    const {
        fn:fnSavedJob,
        loading:loadingSavedJob
    } = useFetch(saveJobs,{
        alreadySaved: saved
    })

    const {loading:loadingDeleteJob,fn:DeleteJob}= useFetch(deleteJob,{
        job_id : job.id
    })

    const handleDeleteJob = async() =>{
        await DeleteJob()
        onJobSaved()
    }

//   useEffect(()=>{
//     if (savedJob !== undefined && savedJob !== null) {
//     setSaved(savedJob.length > 0)
//     } else {
//     setSaved(false)
//     }
//   },[savedJob])



  return (
    <Card className="bg-[#081028] text-white">
      <CardHeader>

            {
                loadingDeleteJob && (
                    <BarLoader className="mt-4" width={"100%"} color="yellow" />
                )
            }

            <CardTitle className="flex justify-between font-extrabold text-2xl ">
                {job.title}

                {isMyJob && (
                <TrashIcon
                    fill="red"
                    size={18}
                    className='text-red-800 cursor-pointer'
                    onClick={handleDeleteJob}
                />          
                )}
                
            </CardTitle>

        </CardHeader>  

        <CardContent className="flex flex-col gap-5 flex-1">
            <div className="flex justify-between">
                {job.company && <img src={job.company.logo_url} className='h-6'/>}
                <div>
                    {job.location}
                </div>
            </div>
                <hr />
            {job.description.slice(0,job.description.indexOf("."))}
        </CardContent>

        <CardFooter className="flex gap-2 justify-between">
            <Link to={`/job/${job.id}`}>
                <Button varient="secondary" className="full bg-orange-600">
                    More Details
                </Button>
            </Link>


                {!isMyJob && (
                    <Button className=" w-15" onClick={handleSaveJob} disabled={loadingSavedJob}>

                        {saved?
                        <Heart size={30} stroke="red" fill="red" ></Heart>:
                        <Heart size={30} stroke="red" ></Heart>
                        }

                    </Button>
                )}

        </CardFooter>
      
    </Card >
  )
}

export default JobCrd