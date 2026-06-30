import { useState, useEffect } from "react";

interface GitHubStats {
  repos: number;
  stars: number;
  followers: number;
  topLanguages: string[];
}

const CACHE_KEY = "github-stats-cache";
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

const FALLBACK: GitHubStats = {
  repos: 26,
  stars: 0,
  followers: 11,
  topLanguages: ["Python", "JavaScript", "TypeScript"],
};

export const useGitHubStats = (username: string = "N1KH1LT0X1N") => {
  const [stats, setStats] = useState<GitHubStats>(FALLBACK);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      // Check cache
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { data, timestamp } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TTL) {
            setStats(data);
            setLoading(false);
            return;
          }
        }
      } catch { /* ignore */ }

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
        ]);

        if (!userRes.ok || !reposRes.ok) throw new Error("API error");

        const user = await userRes.json();
        const repos = await reposRes.json();

        // Calculate stars
        const totalStars = repos.reduce((sum: number, r: { stargazers_count: number }) => sum + r.stargazers_count, 0);

        // Get top languages
        const langCounts: Record<string, number> = {};
        repos.forEach((r: { language: string | null }) => {
          if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
        });
        const topLanguages = Object.entries(langCounts)
          .sort(([, a], [, b]) => b - a)
          .slice(0, 5)
          .map(([lang]) => lang);

        const data: GitHubStats = {
          repos: user.public_repos,
          stars: totalStars,
          followers: user.followers,
          topLanguages,
        };

        setStats(data);
        localStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
      } catch {
        // Use fallback on error
        setStats(FALLBACK);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [username]);

  return { stats, loading };
};
