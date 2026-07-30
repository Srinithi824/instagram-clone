import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Suggestion() {
  const [profile,setProfile]=useState(null);
  const[suggestions,setSuggestion]=useState([]);

  useEffect(()=>{
    fetch("http://localhost:3000/profile")
    .then(data => data.json())
    .then(data => setProfile(data))
    .catch(err =>console.log(err))
    
  
    fetch("http://localhost:3000/suggestions")
    .then(data => data.json())
    .then(data => setSuggestion(data))
    .catch(err =>console.log(err))

  },[])

const handleFollow =async (id , username) =>{
    axios.post('http://localhost:3000/followers' ,{"id":id,"username":username})
    .then(alert('followed'))
    .catch(err => console.log(err))
}

  return (
     <div>
      <div className='suggestion m-4'>
      {profile ?
           <div className='d-flex '>
              <img className='dp rounded-circle' src={profile.profilePic} alt='profile pic' />
              <h5>{profile.username}</h5>
              <small className='ms-auto text-primary'>Switch</small>
            </div>
            :<p>Loading</p>}
            <div className='d-flex'>
              <p>Suggested for you</p>
              <b className='ms-auto'>See All</b>
            </div>



            {suggestions.length > 0 ? (
                <div>
                    {suggestions.map((suggestions) => (
                        <div className='my-1' key={suggestions.id}>
                            <div className='d-flex '>
                                <img className='dp rounded-circle' src={suggestions.profilePic} alt='profile pic' />
                                <h5>{suggestions.username}</h5>
                                <a className='text-primary ms-auto' onClick={()=>{handleFollow(suggestions.id,suggestions.username)}}>Follow</a>
                            </div>
                    </div>
                    ))}
                </div>
            ) : (
                <div>
                    Loading 
                </div>
            )} 
     </div>

  </div>
  )
}

export default Suggestion