// by gpt
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import z from 'zod'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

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

import { Building2, UploadCloud } from "lucide-react"
import useFetch from '@/hooks/useFetch'
import { addNewCompany } from '@/api/apiCompanies'
import { BarLoader } from 'react-spinners'

const schema = z.object({
  name: z.string().min(1, {
    message: "Company Name is Required"
  }),

  logo: z.any().refine(
    (file) =>
      file?.[0]?.type === "image/jpeg" ||
      file?.[0]?.type === "image/png",

    {
      message: "Only JPG or PNG images are allowed"
    }
  )
})

const AddCompanyDrawer = ({ fetchCompanies }) => {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schema)
  })

  const{
    loading:loadingAddCompany,
    error:errorAddCompany,
    data:dataAddCompany,
    fn:fnAddCompany
  } = useFetch(addNewCompany)

  const onSubmit = (data) => {
    fnAddCompany({
        ...data,
        logo:data.logo[0]
    })

    // API CALL SOON

    reset()
  }

  useEffect(()=>{
    if(dataAddCompany?.length > 0) fetchCompanies()
  },[loadingAddCompany])

  return (
    <Drawer>

      <DrawerTrigger asChild>

        <Button className="bg-orange-600 hover:bg-orange-700 text-white font-bold">
          Add Company
        </Button>

      </DrawerTrigger>

      <DrawerContent className="bg-[#081028] text-white border-t border-gray-700">

        <div className="mx-auto w-full max-w-md">

          <DrawerHeader>

            <DrawerTitle className="text-3xl font-extrabold flex flex-col items-center gap-2 text-white">
              <Building2 className="text-orange-500" />
              Add New Company
            </DrawerTitle>

          </DrawerHeader>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5 px-4 pb-6"
          >

            {/* Company Name */}

            <div className="flex flex-col gap-2">

              {/* <label className="text-sm font-semibold text-gray-300">
                Company Name
              </label> */}

              <Input
                placeholder="Enter company name"
                className="bg-[#0d1735] border border-gray-700 text-white h-12"
                {...register("name")}
              />

              {errors.name && (
                <p className="text-red-500 text-sm">
                  {errors.name.message}
                </p>
              )}

            </div>

            {/* Company Logo */}

            <div className="flex flex-col gap-2">

              {/* <label className="text-sm font-semibold text-gray-300">
                Company Logo
              </label> */}

              <div className="border border-dashed border-gray-600 rounded-xl p-6 flex flex-col items-center justify-center gap-3 bg-[#0d1735]">

                <UploadCloud size={40} className="text-orange-500" />

                <p className="text-sm text-gray-400">
                  Upload JPG or PNG logo
                </p>

                <Input
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  className="bg-transparent text-gray-300"
                  {...register("logo")}
                />

              </div>

              {errors.logo && (
                <p className="text-red-500 text-sm">
                  {errors.logo.message}
                </p>
              )}

            </div>
              {
                errorAddCompany?.message && (
                    <p>{errorAddCompany.message}</p>
                )
              }
            {loadingAddCompany && <BarLoader width={"100%"}/>}

            <DrawerFooter className="px-0">

              <Button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold h-12"
                onClick={handleSubmit(onSubmit)}
              >
                Add Company
              </Button>

              <DrawerClose asChild>

                <Button
                  variant="outline"
                  className="border-gray-600 bg-transparent text-white hover:bg-gray-800"
                >
                  Cancel
                </Button>

              </DrawerClose>

            </DrawerFooter>

          </form>

        </div>

      </DrawerContent>

    </Drawer>
  )
}

export default AddCompanyDrawer