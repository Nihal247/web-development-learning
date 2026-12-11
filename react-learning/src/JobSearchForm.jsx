import { useState } from "react";
function JobSearch(){
const [jobTitle ,setJobTitle]=useState("");
const [location, setLocation]=useState("");
const [isSubmitted, setIsSubmitted]=useState(false);
const [error, setError] = useState("");
const [savedJobs, setSavedJobs]=useState(["Frontend Developer",
    "React Developer"])
const [user, setUser] = useState({
  name: "Nihal",
  role: "Frontend Developer",
  location: "Kerala"
});
const [applications, setApplications] = useState([
  { id: 1, company: "Google", status: "Applied" },
  { id: 2, company: "Amazon", status: "Applied" },
  { id: 3, company: "Microsoft", status: "Applied" }
]);
function handleSubmit(event){
    event.preventDefault();
    if (jobTitle.trim() === "") {
  setError("Please enter a job title");
  return;
}

if (location.trim() === "") {
  setError("Please enter a location");
  return;
}
  setError("")
    setIsSubmitted(true);
console.log("Searching jobs...");
  console.log("Job Title:", jobTitle);
  console.log("Location:", location);

}
function updateApplicationStatus() {
  setApplications(
    applications.map((application)=>{
      if(application.id===1){
        return{
          ...application,status: "Interview"
        }
      }
      return application;

    })
  )

}
function removeApplication() {
  setApplications(
    applications.filter((application)=>{
      return application.id !==2;
    })
  )
}

function addJob(){
  setSavedJobs([...savedJobs,"Backend Developer"])
}
function removeJob() {
  setSavedJobs(
    savedJobs.filter((job) => {
      return job !== "React Developer";
    })
  );
}
function updateLocation(){
  setUser({...user,location:"Bengaluru"})
}
return(<>
<h2>Saved Jobs</h2>
<h2>User Profile</h2>
<p>Name: {user.name}</p>
<p>Role: {user.role}</p>
<p>Location: {user.location}</p>
<h2>Job Applications</h2>
{applications.map((application) => (
<div key={application.id}>
  <h2>{application.company}</h2>
  <p>{application.status}</p>
</div>
))}
<button type="button" onClick={updateApplicationStatus}>Update Google Status</button>
<button type="button" onClick={removeApplication}>Remove Amazon</button>
{savedJobs.map((jobs,index)=>(
  <p key={index}>{jobs}</p>
))}
<form onSubmit={handleSubmit}>
<input
value={jobTitle}
onChange={(event)=>setJobTitle(event.target.value)}
placeholder="Enter job title"
/>
<input
value={location}
onChange={(event)=>setLocation(event.target.value)}
placeholder="Enter location"

/>
<button type="submit">Search</button>
<button type="button" onClick={addJob}>
  Add Backend Developer
</button>
<button type="button" onClick={removeJob}>
  Remove React Developer
</button>
<button type="button" onClick={updateLocation}>Update Location</button>
</form>
{error && <p>{error}</p>}
{isSubmitted&&(<div><h2>{jobTitle}</h2>
<p>{location}</p></div>)}
</>)}

export default JobSearch;