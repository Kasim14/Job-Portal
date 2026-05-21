import React from 'react'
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

import { Button } from '@/components/ui/button'
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import z from 'zod'
import { useForm, Controller } from 'react-hook-form' // by gpt
import { zodResolver } from '@hookform/resolvers/zod'

import useFetch from '@/hooks/useFetch'
import { applyToJob } from '@/api/apiApplications'

import { BarLoader } from 'react-spinners'

const ApplyJob = ({ user, job, applied = false, fetchJob }) => {

    const schema = z.object({
        experience: z
            .number()
            .min(0, { message: "Experience must be at least 0" })
            .int(),

        // by gpt -> values should match radio button values
        education: z.enum(
            ["intermediate", "graduate", "post-graduate"],
            {
                message: "Education is required"
            }
        ),

        // by gpt
        skills: z.string().min(1, {
            message: "Skills are required"
        }),

        // by gpt
        resume: z
            .any()
            .refine(
                (file) =>
                    file?.[0] &&
                    (
                        file[0].type === "application/pdf" ||
                        file[0].type === "application/msword" ||
                        file[0].type ===
                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    ),
                {
                    message: "Only PDF or WORD files are allowed"
                }
            )
    })

    const {
        loading: loadingApply,
        error: errorApply,
        fn: fnApply
    } = useFetch(applyToJob)

    // by gpt
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        reset
    } = useForm({
        resolver: zodResolver(schema),
    })

    const onSubmitForm = (data) => {

        fnApply({
            ...data,
            job_id: job.id,
            candidate_id: user.id,
            name: user.fullName,

            // by gpt -> spelling fixed
            status: "Applied",

            resume: data.resume[0]
        }).then(() => {
            fetchJob()
            reset()
        })
    }

    return (
        <div>

            <Drawer open={applied ? false : undefined}>

                <DrawerTrigger asChild>

                    <Button
                        className={
                            job?.isOpen
                                ? "bg-green-700 hover:bg-green-800 w-full mt-5"
                                : "bg-red-800 hover:bg-red-900 w-full mt-5"
                        }
                        disabled={!job?.isOpen || applied}
                    >
                        {
                            job?.isOpen
                                ? (applied ? "Applied" : "Apply Now")
                                : "Hiring Closed"
                        }
                    </Button>

                </DrawerTrigger>

                <DrawerContent className="bg-[#081028] text-white border-none">

                    <div className="mx-auto w-full max-w-lg">

                        <DrawerHeader>

                            <DrawerTitle className="text-2xl font-bold text-orange-500">
                                Apply for {job?.title}
                            </DrawerTitle>

                            <DrawerDescription className="text-gray-300">
                                at {job?.company?.name}
                                <br />
                                Please fill the form below carefully.
                            </DrawerDescription>

                        </DrawerHeader>

                        <form
                            onSubmit={handleSubmit(onSubmitForm)}
                            className="flex flex-col gap-5 p-5"
                        >

                            {/* Experience */}
                            <div className="flex flex-col gap-2">

                                <Label>Years of Experience</Label>

                                <Input
                                    type="number"
                                    placeholder="Enter your experience"
                                    className="bg-[#0d1635] border-gray-700 text-white"
                                    {...register("experience", {
                                        valueAsNumber: true
                                    })}
                                />

                                {errors.experience && (
                                    <p className="text-red-500 text-sm">
                                        {errors.experience.message}
                                    </p>
                                )}

                            </div>

                            {/* Skills */}
                            <div className="flex flex-col gap-2">

                                <Label>Skills</Label>

                                <Input
                                    type="text"
                                    placeholder="HTML, CSS, React..."
                                    className="bg-[#0d1635] border-gray-700 text-white"
                                    {...register("skills")}
                                />

                                {errors.skills && (
                                    <p className="text-red-500 text-sm">
                                        {errors.skills.message}
                                    </p>
                                )}

                            </div>

                            {/* Education */}
                            <div className="flex flex-col gap-3">

                                <Label>Education</Label>

                                <Controller
                                    name="education"
                                    control={control}

                                    render={({ field }) => (

                                        <RadioGroup
                                            onValueChange={field.onChange}
                                            value={field.value}
                                            className="flex flex-col gap-3"
                                        >

                                            <div className="flex items-center gap-3">
                                                <RadioGroupItem
                                                    value="intermediate"
                                                    id="r1"
                                                />
                                                <Label htmlFor="r1">
                                                    Intermediate
                                                </Label>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <RadioGroupItem
                                                    value="graduate"
                                                    id="r2"
                                                />
                                                <Label htmlFor="r2">
                                                    Graduate
                                                </Label>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <RadioGroupItem
                                                    value="post-graduate"
                                                    id="r3"
                                                />
                                                <Label htmlFor="r3">
                                                    Post Graduate
                                                </Label>
                                            </div>

                                        </RadioGroup>

                                    )}
                                />

                                {errors.education && (
                                    <p className="text-red-500 text-sm">
                                        {errors.education.message}
                                    </p>
                                )}

                            </div>

                            {/* Resume Upload */}
                            <div className="flex flex-col gap-2">

                                <Label>Upload Resume</Label>

                                <Input
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    className="bg-[#0d1635] border-gray-700 text-white file:text-gray-300"
                                    
                                    // by gpt
                                    {...register("resume")}
                                />

                                {errors.resume && (
                                    <p className="text-red-500 text-sm">
                                        {errors.resume.message}
                                    </p>
                                )}

                            </div>

                            {/* API Error */}
                            {/* by gpt */}
                            {errorApply?.message && (
                                <p className="text-red-500 text-sm">
                                    {errorApply.message}
                                </p>
                            )}

                            {/* Loader */}
                            {loadingApply && (
                                <BarLoader width={"100%"} color="orange" />
                            )}

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                className="bg-orange-600 hover:bg-orange-700 text-white font-bold"
                            >
                                Apply Job
                            </Button>

                        </form>

                        <DrawerFooter>

                            <DrawerClose asChild>

                                <Button
                                    variant="outline"
                                    className="bg-transparent text-white border-gray-600"
                                >
                                    Cancel
                                </Button>

                            </DrawerClose>

                        </DrawerFooter>

                    </div>

                </DrawerContent>

            </Drawer>

        </div>
    )
}

export default ApplyJob