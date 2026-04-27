"use client";

import { useEffect, useState } from "react";

type Job = {
  id: number;
  title: string;
  company_name: string;
  candidate_required_location: string;
  url: string;
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      const response = await fetch(
        "https://remotive.com/api/remote-jobs"
      );

      const data = await response.json();

      setJobs(data.jobs.slice(0, 50));
      setLoading(false);
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <h1>Job Board Explorer</h1>

      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p style={{ marginTop: "20px" }}>Loading...</p>
      ) : (
        filteredJobs.map((job) => (
          <div key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.company_name}</p>
            <p>{job.candidate_required_location}</p>

            <a href={job.url} target="_blank">
              Apply
            </a>
          </div>
        ))
      )}
    </main>
  );
}