import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from './button'
import {
  SignIn,
  SignInButton,
  SignUpButton,
  UserButton,
  SignedIn,
  SignedOut,
  useUser
} from "@clerk/clerk-react";
import { PenBox } from 'lucide-react'




const Header = () => {

  const [showSignIn, setShowSignIn] = useState(false)

  const [searchParams,setSearchParams] = useSearchParams();

  const {user} = useUser()

  useEffect(()=>{
    if(searchParams.get('sign-in')){
      setShowSignIn(true)
    }

  },[searchParams])

  const handleOverlayClick = (e) => {
    if(e.target == e.currentTarget){
      setShowSignIn(false)
      setSearchParams({})
    }
  }

  return (
    <>
    <nav className='py-4 flex justify-between items-center mb-5'>
        <Link>
            <h1 className='text-4xl font-bold font-serif'><span className='text-5xl'>C</span>areer<span className='text-orange-600 text-5xl font-bold font-stretch-125%'>Quest</span></h1>
        </Link>
        
        <div className="flex gap-8">
           <SignedOut>
              <Button
                variant="outline"
                onClick={() => setShowSignIn(true)}
              >
                Login
              </Button>

              <Button variant="outline">
                Sign Up
              </Button>
            </SignedOut>

          <SignedIn>

            {user?.unsafeMetadata.role == 'recruiter' && (
              <Link to="/post-job">
              <Button variant="outline">
                Post Job
              </Button>
            </Link>
            )}

            <UserButton appearance={{
              elements:{
                avatarBox:"w-20 h-20 border-orange-600 border-2 rounded-full"
              }
            }}>

            <UserButton.MenuItems>

              <UserButton.Link
                label="My Jobs"
                labelIcon={<span>💼</span>}
                href="/myJobs"
              />

              <UserButton.Link
                label="Saved Jobs"
                labelIcon={<span>⭐</span>}
                href="/saved-jobs"
              />

            </UserButton.MenuItems>
</UserButton>
          </SignedIn>
        </div>

    </nav>

    {
  showSignIn && (
    <div
      className='fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center'
      onClick={handleOverlayClick}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <SignIn
              forceRedirectUrl='/onboarding'
              fallbackRedirectUrl='/onboarding'
            />
          </div>
        </div>
      )
    }

    </>
  )
}

export default Header
