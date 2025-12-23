function ProfileCard({ profile }) {
  return (
    <div className="w-72 bg-white rounded-xl shadow-md p-4">
      
      <img
        src={profile.image}
        alt={profile.name}
        className="w-24 h-24 rounded-full mx-auto"
      />

      <h2 className="text-lg font-semibold text-center mt-3">
        {profile.name}
      </h2>

      <p className="text-sm text-gray-600 text-center">
        {profile.role}
      </p>

      <p className="text-sm text-center">
        {profile.company} • {profile.location}
      </p>

      <p className="text-xs text-gray-500 text-center mt-2">
        {profile.connections}+ connections
      </p>

      <button className="mt-4 w-full border border-blue-600 text-blue-600 py-1 rounded-full hover:bg-blue-50">
        Connect
      </button>

    </div>
  );
}

export default ProfileCard;
