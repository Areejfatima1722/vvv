"use client";
import { useState } from "react" with { "ssr": false };

type PageType = "home" | "services" | "doctors" | "appointments" | "contact";

export default function Page() {
  const [page, setPage] = useState<PageType>("home");

  const img: Record<PageType, string> = {
    home: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3",
    services: "https://images.unsplash.com/photo-1579684385127-1ef15d508118",
    doctors: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95",
    appointments: "https://images.unsplash.com/photo-1580281657527-47f249e8f4df",
    contact: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
  };

  return (
    <div className="min-h-screen flex flex-col bg-green-100">
      <nav className="flex justify-between p-4 bg-green-600 text-white">
        <h1>Hospital</h1>
        <div className="flex gap-6">
          {(["home","services","doctors","appointments","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-green-600 text-white mt-auto">© 2026</footer>
    </div>
  );
}