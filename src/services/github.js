const BASE = "https://api.github.com";
const headers = {
  Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
  Accept: "application/vnd.github.v3+json",
};

export async function fetchUser(username) {
  const res = await fetch(`${BASE}/users/${username}`, { headers });
  if (!res.ok) throw new Error("User not found");
  return res.json();
}

export async function fetchRepos(username) {
  const res = await fetch(
    `${BASE}/users/${username}/repos?sort=stars&per_page=12`, { headers }
  );
  return res.json();
}

export async function fetchLanguages(username, repos) {
  const results = await Promise.all(
    repos.slice(0, 6).map((r) =>
      fetch(`${BASE}/repos/${username}/${r.name}/languages`, { headers })
        .then((res) => res.json())
    )
  );
  // Merge all language byte counts
  return results.reduce((acc, langs) => {
    Object.entries(langs).forEach(([lang, bytes]) => {
      acc[lang] = (acc[lang] || 0) + bytes;
    });
    return acc;
  }, {});
}