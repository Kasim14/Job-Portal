import React from 'react'
import { Card,CardHeader,CardTitle,CardContent,CardFooter } from './ui/card'
import { Boxes, BriefcaseBusiness, Download, School } from 'lucide-react'
import useFetch from '@/hooks/useFetch'
import { updateApplications } from '@/api/apiApplications'
import { BarLoader } from 'react-spinners'


import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const ApplicationCard = ({application,isCandidate = false}) => {


  
    const handleDownload = () => {
        const link = document.createElement("a")
        link.href = application?.resume
        link.target = "_blank"
        link.click()
    }

    const{
      loading:loadingHiringStatus,
      fn:fnHiringStatus
    } = useFetch(updateApplications,{job_id : application.job_id})


    const handleStatusChange = (status) =>{
      fnHiringStatus(status)
    }

  return (
<Card className="bg-[#081028] border border-gray-800 text-white mt-5 rounded-2xl shadow-lg hover:border-orange-500 transition-all duration-300">

    {loadingHiringStatus && (
        <BarLoader width={"100%"} color="orange" />
    )}

    <CardHeader className="pb-3">

        <CardTitle className="flex justify-between items-start">

            <div>
                <h2 className="text-3xl font-extrabold tracking-tight">
                    {
                        isCandidate
                        ? `${application?.job?.title} at ${application?.job?.company?.name}`
                        : application?.name
                    }
                </h2>

                <p className="text-sm text-gray-400 mt-1">
                    Applicant Details
                </p>
            </div>

            <button
                onClick={handleDownload}
                className="bg-white hover:bg-orange-500 hover:text-white transition-all duration-300 text-black rounded-full p-2"
            >
                <Download size={18} />
            </button>

        </CardTitle>

    </CardHeader>

    <CardContent className="flex flex-col gap-5">

        {/* Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <div className="bg-[#0d1635] border border-gray-700 rounded-xl p-4 flex items-center gap-3">

                <div className="bg-orange-500/20 p-2 rounded-lg">
                    <BriefcaseBusiness
                        size={18}
                        className="text-orange-400"
                    />
                </div>

                <div>
                    <p className="text-xs text-gray-400">
                        Experience
                    </p>

                    <p className="font-semibold">
                        {application?.experience} Years
                    </p>
                </div>

            </div>

            <div className="bg-[#0d1635] border border-gray-700 rounded-xl p-4 flex items-center gap-3">

                <div className="bg-orange-500/20 p-2 rounded-lg">
                    <School
                        size={18}
                        className="text-orange-400"
                    />
                </div>

                <div>
                    <p className="text-xs text-gray-400">
                        Education
                    </p>

                    <p className="font-semibold capitalize">
                        {application?.education}
                    </p>
                </div>

            </div>

            <div className="bg-[#0d1635] border border-gray-700 rounded-xl p-4 flex items-center gap-3">

                <div className="bg-orange-500/20 p-2 rounded-lg">
                    <Boxes
                        size={18}
                        className="text-orange-400"
                    />
                </div>

                <div>
                    <p className="text-xs text-gray-400">
                        Skills
                    </p>

                    <p className="font-semibold">
                        {application?.skills}
                    </p>
                </div>

            </div>

        </div>

        <hr className="border-gray-700" />

    </CardContent>

    <CardFooter className="flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-start md:items-center">

        <span className="text-gray-400 text-sm">
            Applied on{" "}
            {new Date(application?.created_at).toLocaleString()}
        </span>

        {
            isCandidate ? (

                <span className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-semibold border border-orange-500/30">
                    {application?.status}
                </span>

            ) : (

                <Select
                    onValueChange={handleStatusChange}
                    defaultValue={application?.status}
                >

                    <SelectTrigger
                        className="
                            w-[180px]
                            bg-[#0d1635]
                            border
                            border-gray-700
                            text-white
                            rounded-xl
                            focus:ring-2
                            focus:ring-orange-500
                        "
                    >

                        <SelectValue
                            placeholder="Application Status"
                        />

                    </SelectTrigger>

                    <SelectContent className="bg-[#081028] text-white border border-gray-700 rounded-xl">

                        <SelectItem
                            value="applied"
                            className="focus:bg-orange-500 focus:text-white"
                        >
                            Applied
                        </SelectItem>

                        <SelectItem
                            value="interviewing"
                            className="focus:bg-orange-500 focus:text-white"
                        >
                            Interviewing
                        </SelectItem>

                        <SelectItem
                            value="hired"
                            className="focus:bg-orange-500 focus:text-white"
                        >
                            Hired
                        </SelectItem>

                        <SelectItem
                            value="rejected"
                            className="focus:bg-orange-500 focus:text-white"
                        >
                            Rejected
                        </SelectItem>

                    </SelectContent>

                </Select>

            )
        }

    </CardFooter>

</Card>
  )
}

export default ApplicationCard
