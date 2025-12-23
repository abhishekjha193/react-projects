import React from 'react'
import profiles from "./data/profile";
import ProfileCard from "./components/ProfileCard";

const App = () => {
  return (
     <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">
        LinkedIn Profiles
      </h1>

      <div className="flex flex-wrap gap-6">
        {profiles.map((profile) => (
          <ProfileCard key={profile.id} profile={profile} />
        ))}
      </div>
    </div>
  )
}

export default App