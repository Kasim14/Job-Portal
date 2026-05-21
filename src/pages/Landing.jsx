import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import ClassNames from "embla-carousel-class-names"
import  companies from "../data/data.json"
import faqs from "../data/faq.json"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
const items = [
  {
    value: "billing",
    trigger: "How does billing work?",
    content:
      "We offer monthly and annual subscription plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups, 24/7 support, and unlimited team members.",
  },
  {
    value: "security",
    trigger: "Is my data secure?",
    content:
      "Yes. We use end-to-end encryption, SOC 2 Type II compliance, and regular third-party security audits. All data is encrypted at rest and in transit using industry-standard protocols.",
  },
  {
    value: "integration",
    trigger: "What integrations do you support?",
    content:
      "We integrate with 500+ popular tools including Slack, Zapier, Salesforce, HubSpot, and more. You can also build custom integrations using our REST API and webhooks.",
  },
]



const Landing = () => {
  return (
    <main className="flex flex-col gap-10 sm:gap-20 py-10 sm:py-20">
      <section className='text-center'>
        <h1 className='flex flex-col items-center justify-center gradient-title font-extrabold font-serif sm:text-6xl lg:text-8xl'>Find Your Dream Job
            <span>And Get Hirred!</span>
        </h1>
        <p className='text-gray-300 sm:mt-4 text-sm sm:text-xl'>Explore thousands of job listings or find the perfect candidate</p>
      </section>
      <div className='flex gap-4 items-center justify-center  font-extrabold'>
        <Link to="/jobs">
            <Button variant="outline" size="xxl" className="">Find Jobs</Button>
        </Link>
        
        <Link to="/post-job">
            <Button variant="secondary" size="xxl" className="bg-orange-700 text-white hover:bg-orange-900">Post Jobs</Button>
        </Link>
      </div>

    {/* Carouser */}
      <Carousel
        opts={{
          align: "center",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 2000,
          }),
          ClassNames()
        ]}
        className="w-full py-10 overflow-hidden"
      >
        <CarouselContent className="flex items-center sm:gap-20 gap-5 mt-5">
          {
            companies.map((company) => (
              <CarouselItem 
                key={company.id} 
                className="basis-1/3 lg:basis-1/5 [&.is-snapped_img]:blur-none [&.is-snapped_img]:scale-125 [&.is-snapped_img]:opacity-100"
              > 
                <img 
                  src={company.path} 
                  alt={company.name} 
                  className='h-9 sm:h-14 object-contain blur-[2px] opacity-40 scale-75 transition-all duration-500 mx-auto w-full'
                />
              </CarouselItem>
            ))
          }
        </CarouselContent>
      </Carousel>
      
    {/* BANNER */}
    <section>
        <div>
            <img src="banner.jpeg" alt="" className="w-full object-cover opacity-80 blur-xs  hover:opacity-100 hover:blur-none transition-all duration-500"/>
        </div>
    </section>

    {/* FAQ */}
    <section className="w-full pt-10 pb-20 px-4">
      <div className="mb-10">
        <h2 className='text-4xl sm:text-5xl font-extrabold text-center'>Frequently Asked Questions</h2>
        <p className='text-center text-gray-400 mt-3 text-lg'>Common questions about our platform</p>
      </div>

      <Accordion type="single" collapsible defaultValue="item-1" className="w-full space-y-4">
        {faqs.map((faq, index) => (
          <AccordionItem 
            key={index} 
            value={`item-${index+1}`} 
            className="border border-gray-800 rounded-lg px-6 bg-gray-900/50 data-[state=open]:bg-gray-900 transition-colors"
          >
            <AccordionTrigger className="text-lg sm:text-xl font-medium hover:no-underline py-5 text-left">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-gray-400 text-base leading-relaxed pb-5">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
    


    </main>
  )
}

export default Landing
