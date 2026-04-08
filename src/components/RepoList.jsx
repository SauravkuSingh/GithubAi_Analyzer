import React from 'react'
const LANG_COLORS = {
  JavaScript: "#f7df1e", TypeScript: "#3178c6", Python: "#3572A5",
  Rust: "#dea584", Go: "#00ADD8", C: "#555555", "C++": "#f34b7d",
  Java: "#b07219", Ruby: "#701516", HTML: "#e34c26", CSS: "#563d7c",
}

const RepoList = ({repos}) => {
  return (
    <div className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-5">
      <div className="flex items-center gap-2 text-xs text-gray-500 font-medium mb-4">
        <span className="w-0.5 h-3 bg-gradient-to-b from-violet-400 to-blue-400 rounded-full" />
        Top Repositories
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {repos.slice(0, 6).map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            // 🧠 LESSON: group + group-hover lets child elements react
            // to the parent being hovered — very clean Tailwind pattern
            className="group bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.05] hover:border-violet-500/25 rounded-xl p-3.5 transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <span className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors truncate">
                {repo.name}
              </span>
              <span className="text-[10px] text-gray-600 flex items-center gap-1 shrink-0">
                ⭐ {formatNum(repo.stargazers_count)}
              </span>
            </div>
            <p className="text-[11px] text-gray-600 mb-3 leading-relaxed line-clamp-2">
              {repo.description || "No description provided"}
            </p>
            <div className="flex items-center gap-3 text-[10px] text-gray-600">
              {repo.language && (
                <span className="flex items-center gap-1">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: LANG_COLORS[repo.language] || "#8b5cf6" }}
                  />
                  {repo.language}
                </span>
              )}
              <span>🍴 {repo.forks_count}</span>
              {repo.license && <span>{repo.license.spdx_id}</span>}
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
function formatNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + "k"
  return n
}

export default RepoList