import supabaseClient, { supabaseUrl } from "@/lib/client";



export async function applyToJob(token,_,jobData){
    const supabase = await supabaseClient(token)

    const random = Math.floor(Math.random()*90000);
    const fileName = `resume-${random}-${jobData.candidate_id}`

    const {error:storageError} = await supabase.storage.from('resumes').upload(fileName,jobData.resumes)

    if(storageError){
        console.log("Error Uploading Resume",storageError)
        return null
    }

    const resume = `${supabaseUrl}/storage/v1/object/public/resumes/${fileName}`


    const {data,error} = await supabase.from("applications").insert([{
        ...jobData,
        resume
    }]).select()

    if(error){
        console.log("Error submitting",error)
    }

    return data;

}

export async function updateApplications(token,{job_id},status){
    const supabase = await supabaseClient(token)

    const {data,error} = await supabase.from("applications").update({
        status:status
    }).eq("job_id",job_id).select()

    if(error || data.length === 0){
            console.log("Error Fetching applications",error)
            return null
    }
        

        return data;

}

export async function getApplications(token,{user_id}){
    const supabase = await supabaseClient(token)

    // const {data,error} = await supabase.from("applications").eq("candidate_id",user_id).select("*,job:jobs(title,company:company(name))")

    // by gpt

    const {data,error} = await supabase
        .from("applications")
        .select("*, job:jobs(title, company:company(name))")
        .eq("candidate_id",user_id)

    if(error){
        console.log("Error Fetching applications",error)
        return null
    }
        

        return data;

} 