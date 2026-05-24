import { useState, useEffect } from "react";
import {
  cacheChapter,
  getCachedChapters
} from "../offline/offlineManager";

import {
  syncOfflineData
} from "../offline/syncManager";

export default function OfflineDashboard() {

  const [chapters, setChapters] =
    useState([]);

  useEffect(() => {

    const data =
      getCachedChapters();

    setChapters(data);

  }, []);

  const downloadSample = () => {

    const sample = [
      {
        title: "Whole Numbers",
        content: "Basic number system"
      }
    ];

    cacheChapter(sample);

    setChapters(sample);

  };

  return (
    <div>

      <h1>📦 Offline Learning Mode</h1>

      <button onClick={downloadSample}>
        Download Chapters Offline
      </button>

      <button onClick={syncOfflineData}>
        Sync Now
      </button>

      <h2>Saved Content</h2>

      {chapters.map((c, i) => (
        <div key={i}>
          <h3>{c.title}</h3>
          <p>{c.content}</p>
        </div>
      ))}

    </div>
  );
}