import {useRef,useEffect, useState } from "react";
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
const [users,setUsers]=useState([]);
const [loading,setLoading]=useState(true);
const [usersError,setUsersError]=useState("")
const inputRef=useRef(null);

function clearJobInput(){
  
  setJobTitle("");
  inputRef.current.focus();
}
function focusJobInput() {
  inputRef.current.focus();

}

async function fetchUsers() {
  try{
    const response = await fetch(
  "https://jsonplaceholder.typicode.com/users"
);
if (!response.ok) {
  throw new Error("Failed to fetch users");
}
const data = await response.json();
setUsers(data);

  }catch(error){
setUsersError(error.message);
  }finally{
    setLoading(false)
  }

}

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
useEffect(()=>{
document.title = "My React Learning";
console.log("Search details changed");
},[jobTitle,location]);
useEffect(()=>{
  const timer= setInterval(()=>{
    console.log("Timer running");
  },1000)
  return()=>{
    clearInterval(timer)
  }
},[]);
useEffect(() => {
  fetchUsers();

}, []);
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
<h2>API Users</h2>
{loading?(
  <p>Loading users...</p>
):usersError?(
<p>{usersError}</p>


):users.length === 0 ?(
   <p>No users found.</p>
):(users.map((user)=>(
  <div key={user.id}>
    <p>{user.name}</p>
    
  </div>
)))}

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
ref={inputRef}
/>
<button type="button" onClick={focusJobInput}>
  Focus Job Input
</button>
<button type="button" onClick={clearJobInput}>Clear Search</button>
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