import { useRef } from "react"
import html2canvas from "html2canvas"
const LANG_COLORS = {
  JavaScript: "#f7df1e", TypeScript: "#3178c6", Python: "#3572A5",
  Rust: "#dea584", Go: "#00ADD8", C: "#555555", "C++": "#f34b7d",
  Java: "#b07219", Ruby: "#701516", Shell: "#89e051", HTML: "#e34c26",
  CSS: "#563d7c", Vue: "#41b883", Svelte: "#ff3e00",
}
const ProfileCard = ({user,languages}) => {

    const cardRef = useRef(null)

    const totalBytes = Object.values(languages).reduce((sum,l)=>sum+l.bytes,0)  
    const langList = Object.entries(languages)
    .map(([name,data])=>{
        const pct = totalBytes > 0 ? Math.round((data.bytes / totalBytes) * 100) : 0
        return {
            name,
            pct,
            color: LANG_COLORS[name] || "#6b7280",
        }
    })
    .sort((a,b)=>b.pct-a.pct)

    const formatNum = (n)=>{
        if(n>=1000) return (n/1000).toFixed(1)+"k"
        return n
    }

    const downloadCard = async()=>{
        if(!cardRef.current) return
        try{
            const canvas = await html2canvas(cardRef.current,{
                backgroundColor:"#0a0a0f",
                scale:2,
                useCORS:true,
            })
            const link = document.createElement("a")
            link.download = `${user.login}-github-card.png`
            link.href = canvas.toDataURL()
            link.click()
        }
        catch(err){
            console.error("Failed to download card",err)
        }
    }


  return (
    <div className="space-y-3">
      {/* 🧠 LESSON: ref on the card so html2canvas can target exactly this element */}
      <div ref={cardRef} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5">

        {/* Avatar + name */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <img
              src={user.avatar_url}
              alt={user.login}
              className="w-16 h-16 rounded-full ring-2 ring-violet-500/30"
            />
            {/* Online indicator */}
            <span className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#0a0a0f]" />
          </div>
          <div>
            <h2 className="font-semibold text-white text-base leading-tight">
              {user.name || user.login}
            </h2>
            <p className="text-gray-500 text-xs mb-1">@{user.login}</p>
            {user.location && (
              <p className="text-gray-600 text-xs">📍 {user.location}</p>
            )}
          </div>
        </div>

        {/* Bio — left border gives it a "quote" feel */}
        {user.bio && (
          <p className="text-gray-400 text-xs leading-relaxed border-l-2 border-violet-500/40 pl-3 mb-4">
            {user.bio}
          </p>
        )}

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {[
            { label: "Repos", value: user.public_repos },
            { label: "Followers", value: formatNum(user.followers) },
            { label: "Following", value: user.following },
            { label: "Gists", value: user.public_gists },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white/[0.03] border border-white/[0.05] rounded-xl p-3 text-center">
              <div className="text-white font-semibold text-base">{value}</div>
              <div className="text-gray-600 text-[10px] mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Language bars */}
        <div>
          <SectionTitle>Languages</SectionTitle>
          <div className="space-y-2">
            {langList.map(({ name, pct, color }) => (
              <div key={name} className="flex items-center gap-2">
                <span className="text-gray-500 text-[11px] w-16 truncate">{name}</span>
                <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, background: color }}
                  />
                </div>
                <span className="text-gray-600 text-[10px] w-7 text-right">{pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={downloadCard}
        className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/8 border border-white/10 rounded-xl py-2.5 text-xs text-gray-400 transition-colors"
      >
        ↓ Download Card
      </button>
    </div>
  )
}
function SectionTitle({ children }) {
  return (
    <div className="flex items-center gap-2 text-xs text-gray-500 font-medium mb-3">
      <span className="w-0.5 h-3 bg-gradient-to-b from-violet-400 to-blue-400 rounded-full" />
      {children}
    </div>
  )
}

function formatNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + "k"
  return n
}

export default ProfileCard