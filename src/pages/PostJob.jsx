import { zodResolver } from '@hookform/resolvers/zod'
import React, { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import z from 'zod'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import MDEditor from '@uiw/react-md-editor'
import { Textarea } from '@/components/ui/textarea'
import AddCompanyDrawer from '@/components/AddCompanyDrawer'
// Controller
 
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup
} from "@/components/ui/select"
import { State } from 'country-state-city'
import { getCompanies } from '@/api/apiCompanies'
import { useUser } from '@clerk/clerk-react'
import { BarLoader } from 'react-spinners'
import useFetch from '@/hooks/useFetch'
import { Navigate, useNavigate } from 'react-router-dom'
import { addNewJob } from '@/api/apiJobs'


const schema = z.object({
  title:z.string().min(1,{message:"Title is Required"}),
// by gpt
description:z.string().min(10,{message:"Description must be at least 10 characters"}),
  location:z.string().min(1,{message:"select a Location"}),
  company_id:z.number().min(1,{message:"Company is Required"}),
  requirements:z.string().min(1,{message:"Requirements is Required"}),  
})

const PostJob = () => {

  const {isLoaded,user} = useUser()

  const {register,control,handleSubmit,formState:{errors}} = useForm({
    defaultValues:{
      location:"",
      company_id:"",
      requirements:""
    },
    resolver:zodResolver(schema)
  })

    const {
      fn:funCompanies,
      data:dataCompanies,
      error:companiesError,
      loading:companiesLoading
    } = useFetch(getCompanies)

      useEffect(()=>{
        if(isLoaded)funCompanies()
      },[isLoaded])

      const {
        loading:loadingCreateJob,
        error:errorCreatingJob,
        data:dataCreateJob,
        fn:fnCreateJob
      } = useFetch(addNewJob)

      const navigate = useNavigate()

      useEffect(()=>{
        if(dataCreateJob?.length>0) navigate("/jobs")
      },[loadingCreateJob])

      // const onSubmit = (data) =>{
      //   fnCreateJob({
      //     ...data,
      //     recruiter_id:user.id,
      //     isOpen:true
      //   })
      // }
      // by gpt
      const onSubmit = (data) =>{
        console.log("FORM DATA :", data)

        fnCreateJob({
          ...data,
          recruiter_id:user.id,
          isOpen:true
        })
      }

      if(!isLoaded || companiesLoading){
        return <BarLoader className="mb-4" width={"100%"} color="orange"/>
      }

      if(user?.unsafeMetadata?.role 
        !== "recruiter"){
        return <Navigate to="/jobs" />
      }
 
  // by gpt

return (

  <div className="max-w-5xl mx-auto px-4 py-10">

    {/* Top Card */}

    <div
      className="
        bg-gradient-to-b
        from-[#081028]
        to-[#030817]
        border
        border-orange-500/10
        rounded-3xl
        shadow-2xl
        shadow-black/30
        overflow-hidden
      "
    >

      {/* Header */}

      <div className="px-8 pt-10 pb-6 text-center border-b border-gray-800">

        <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-semibold mb-5">

          Recruiter Panel

        </div>

        <h1 className="font-extrabold text-5xl sm:text-7xl tracking-tight text-white">

          Post a Job

        </h1>

        <p className="text-gray-400 mt-4 text-lg">

          Create and publish new opportunities for candidates

        </p>

      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-8 flex flex-col gap-6"
      >

        {/* Job Title */}

        <div className="space-y-2">

          {/* <label className="text-sm font-semibold text-gray-300">

            Job Title

          </label> */}

          <Input
            placeholder="Eg. Frontend Developer"
            className="
              h-14
              rounded-2xl
              bg-[#0A122E]
              border border-gray-700
              text-white
              placeholder:text-gray-500
              focus:border-orange-500
              focus:ring-2
              focus:ring-orange-500/20
            "
            {...register("title")}
          />

          {errors.title?.message && (
            <p className="text-red-500 text-sm">
              {errors.title?.message}
            </p>
          )}

        </div>

        {/* Description */}

        <div className="space-y-2">

          {/* <label className="text-sm font-semibold text-gray-300">

            Job Description

          </label> */}

          <Textarea
            placeholder="Describe the job role..."
            className="
              min-h-[140px]
              rounded-2xl
              bg-[#0A122E]
              border border-gray-700
              text-white
              placeholder:text-gray-500
              focus:border-orange-500
              focus:ring-2
              focus:ring-orange-500/20
            "
            {...register("description")}
          />

          {errors.description?.message && (
            <p className="text-red-500 text-sm">
              {errors.description?.message}
            </p>
          )}

        </div>

        {/* Filters Row */}

        <div className="grid md:grid-cols-2 gap-4">

          {/* Location */}

          <div className="space-y-2">

            {/* <label className="text-sm font-semibold text-gray-300">

              Location

            </label> */}

            <Controller
              name="location"
              control={control}
              render={({ field }) => (

                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                >

                  <SelectTrigger
                    className="
                      h-14
                      bg-[#0A122E]
                      text-white
                      border border-gray-700
                      w-full
                    "
                  >

                    <SelectValue placeholder="Select Location" />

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

              )}
            />

            {errors.location?.message && (
              <p className="text-red-500 text-sm">
                {errors.location?.message}
              </p>
            )}

          </div>

          {/* Company */}

          <div className="space-y-2">

            {/* <label className="text-sm font-semibold text-gray-300">

              Company

            </label> */}

            <Controller
              name="company_id"
              control={control}
              render={({ field }) => (

                <Select
                  value={field.value ? String(field.value) : ""}
                  onValueChange={(value) =>
                    field.onChange(Number(value))
                  }
                >

                  <SelectTrigger
                    className="
                      h-14
                      bg-[#0A122E]
                      text-white
                      border border-gray-700
                      w-full
                    "
                  >

                    <SelectValue placeholder="Select Company">
                      {
                        field.value
                          ? dataCompanies?.find(
                              (com) =>
                                com.id === Number(field.value)
                            )?.name
                          : "Select Company"
                      }
                    </SelectValue>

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

              )}
            />

            {errors.company_id?.message && (
              <p className="text-red-500 text-sm">
                {errors.company_id?.message}
              </p>
            )}

          </div>

        </div>

        {/* Add Company */}

        <div className="flex justify-end">

          <AddCompanyDrawer fetchCompanies={funCompanies} />

        </div>

        {/* Requirements */}

        <div className="space-y-2">

          {/* <label className="text-sm font-semibold text-gray-300">

            Requirements

          </label> */}

          <div
            className="
              overflow-hidden
              border border-gray-700
            "
          >

            <Controller
              name="requirements"
              control={control}
              render={({ field }) => (

                <MDEditor
                  value={field.value || ""}
                  onChange={(value) =>
                    field.onChange(value || "")
                  }
                />

              )}
            />

          </div>

          {errors.requirements?.message && (
            <p className="text-red-500 text-sm">
              {errors.requirements?.message}
            </p>
          )}

        </div>

        {/* API Error */}

        {errorCreatingJob?.message && (

          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-400">

            {errorCreatingJob.message}

          </div>

        )}

        {/* Loader */}

        {loadingCreateJob && (
          <BarLoader width={"100%"} color="orange" />
        )}

        {/* Submit */}

        <Button
          type="submit"
          className="
            h-14
            rounded-2xl
            bg-orange-500
            hover:bg-orange-600
            text-lg
            font-bold
            shadow-lg
            shadow-orange-500/20
          "
        >

          Publish Job

        </Button>

      </form>

    </div>

  </div>

)
}

export default PostJob
