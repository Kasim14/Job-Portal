import { useUser } from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'
import { BarLoader } from 'react-spinners'
import { Button } from '@/components/ui/button'
import { useEffect } from 'react'

const OnBoarding = () => {

  const navigate = useNavigate()
  const { user, isLoaded } = useUser()

  useEffect(() => {
    if (isLoaded && user?.unsafeMetadata?.role) {
      navigate(
        user?.unsafeMetadata?.role === "recruiter"
          ? "/post-job"
          : "/jobs"
      )
    }
  }, [isLoaded, user, navigate])

  if (!isLoaded) {
    return (
      <BarLoader
        className='mb-5'
        width={"100%"}
        color="orange"
      />
    )
  }

  const handleRoleSelection = async (role) => {
    try {
      await user.update({
        unsafeMetadata: { role }
      })

      navigate(
        role === "recruiter"
          ? "/post-job"
          : "/jobs"
      )

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='flex items-center flex-col gap-5 justify-center w-full h-[60vh] sm:h-[70vh]'>

      <h1 className='text-7xl sm:text-8xl tracking-tighter'>
        I am a ...
      </h1>

      <div className="btns flex gap-[5rem] mt-7">

        <Button
          className='text-5xl py-10 px-10 font-extrabold'
          onClick={() => handleRoleSelection("recruiter")}
        >
          I'm a Recruiter
        </Button>

        <Button
          className='text-5xl py-10 px-10 bg-orange-500 hover:bg-orange-800 font-extrabold'
          onClick={() => handleRoleSelection("candidate")}
        >
          I'm a Candidate
        </Button>

      </div>

    </div>
  )
}

export default OnBoarding