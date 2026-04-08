import React from 'react'

const SearchBar = ({username,setUsername,loading,onSearch}) => {
    function handleKey(e){
        if(e.key==="Enter"){
            onSearch();
        }
    }
  return (
    <div className='text-center py-10'>

        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/25 rounded-full px-4 py-1.5 text-xs text-violet-400 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Powered by Gemini AI
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tight leading-tight mb-3">
            Analyze any{" "}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                GitHub Profile
            </span>
        </h1>
        <p className="text-gray-500 text-sm max-w-sm mx-auto mb-8 leading-relaxed">
            Get AI-powered insights, language breakdowns,
            and an honest developer personality read.
        </p>
        <div className="flex gap-2 max-w-md mx-auto">
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Enter GitHub username..."
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-violet-500/50 transition-colors"
        />
        <button
          onClick={onSearch}
          disabled={loading}
          className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 disabled:opacity-50 rounded-xl px-5 py-3 text-sm font-medium text-white transition-all active:scale-95"
        >
          {loading ? "..." : "Analyze →"}
        </button>
      </div>
    </div>
  )
}

export default SearchBar