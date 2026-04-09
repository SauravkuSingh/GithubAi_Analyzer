import { useState } from 'react'
import ProfileCard from './components/ProfileCard'
import SearchBar from './components/SearchBar'
import { fetchLanguages, fetchRepos, fetchUser } from './services/github'
import { analyzeProfile } from "./services/gemini"
import RepoList from './components/RepoList'
import AIInsights from './components/AIInsights'

const aiCache = {}

function App() {
  const [username, setUsername] = useState("")
  const [data, setData] = useState(null)       
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [aiData, setAiData] = useState(null)
  const [aiLoading, setAiLoading] = useState(false)

//Cache AI results to avoid repeated API calls
async function handleSearch() {
    if (!username.trim()) return
    setLoading(true)
    setError("")
    setData(null)
    setAiData(null)

    try {
      const [user, repos] = await Promise.all([
        fetchUser(username),
        fetchRepos(username),
      ])
      const languages = await fetchLanguages(username, repos)
      setData({ user, repos, languages })
      setLoading(false)

      if (aiCache[username.toLowerCase()]) {
        setAiData(aiCache[username.toLowerCase()])
        return
      }

      setAiLoading(true)
      analyzeProfile(user, repos, languages)
        .then(result => {
          aiCache[username.toLowerCase()] = result  
          setAiData(result)
        })
        .catch(() => setAiData(null))
        .finally(() => setAiLoading(false))

    } catch (err) {
      setError("User not found. Check the username and try again.")
      setLoading(false)
    }
  }
// --------



  async function handleSearch(){
    if(!username.trim()) return;
    setLoading(true);
    setError("");
    setData(null);
    setAiData(null);

    try{
      const [userRes, reposRes] = await Promise.all([
        // fetch(`https://api.github.com/users/${username}`),
        // fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`)
        fetchUser(username),
        fetchRepos(username),
      ])
      const languages  = await fetchLanguages(username,reposRes)
      setData({user:userRes,repos:reposRes,languages})
      setAiLoading(true)
      analyzeProfile(userRes,reposRes,languages)
      .then(setAiData)
      .catch(()=>setAiData(null))
      .finally(()=>{
        setAiLoading(false)
      })
    }
    catch(err){
      setError("User not found. Check the username and try again.")
    }
    finally{
      setLoading(false)
    }
  }

  return (
    <>
     <div className="min-h-screen bg-[#0a0a0f] text-white px-4 py-10">
      <div className="max-w-5xl mx-auto">

        <SearchBar
          username={username}
          setUsername={setUsername}
          onSearch={handleSearch}
          loading={loading}
        />

        {error && (
          <p className="text-center text-red-400 text-sm mt-6">{error}</p>
        )}

        {loading && <LoadingSkeleton />}

        {data && !loading && (
          <div className="mt-8 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-4">
              <ProfileCard user={data.user} languages={data.languages} />
              <RepoList repos={data.repos} />
            </div>
            <AIInsights data={aiData} loading={aiLoading} />
          </div>
        )}

      </div>
    </div>
    </>
  )
}
function LoadingSkeleton() {
  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-[300px_1fr] gap-4 animate-pulse">
      <div className="bg-white/5 border border-white/8 rounded-2xl h-80" />
      <div className="space-y-3">
        <div className="bg-white/5 border border-white/8 rounded-2xl h-36" />
        <div className="bg-white/5 border border-white/8 rounded-2xl h-36" />
      </div>
    </div>
  )
}

export default App
