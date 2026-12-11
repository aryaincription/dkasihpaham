 "use client";
import { useEffect,useState } from "react";
type FileData={recipient:{display_name:string;case_number:string;letter_title:string|null;letter_content:string|null;signature:string|null;closing_message:string|null};photos:{id:string;url:string|null;caption:string|null;description:string|null;taken_at:string|null}[]};
export default function PrivateFile(){
 const [data,setData]=useState<FileData|null>(null);const [error,setError]=useState("");
 useEffect(()=>{fetch("/api/my-file").then(async r=>{if(!r.ok)throw new Error();return r.json();}).then(setData).catch(()=>setError("Your file could not be opened. Please return to the homepage and enter your code again."));},[]);
 if(error)return <main className="min-h-screen grid place-items-center p-6 text-center"><div><p>{error}</p><a className="btn inline-block mt-5" href="/">Back to entrance</a></div></main>;
 if(!data)return <main className="min-h-screen grid place-items-center">Opening your little file... ✨</main>;
 const r=data.recipient;
 return <main className="mx-auto max-w-4xl px-5 py-12">
  <header className="text-center"><div className="text-5xl">🕵️‍♀️</div><p className="mt-5 text-xs font-bold tracking-[.3em] text-[#a58b70]">CONFIDENTIAL CASE FILE</p><h1 className="mt-3 font-display text-4xl">{r.case_number}</h1><p className="mt-2 text-[#9b8878]">A little something, just for you.</p></header>
  <article className="paper-texture card mx-auto mt-10 max-w-3xl p-7 sm:p-12"><div className="text-sm text-[#a58b70]">A PERSONAL LETTER</div><h2 className="mt-4 font-display text-3xl">{r.letter_title||"A little story about you and me."}</h2><div className="mt-8 whitespace-pre-wrap leading-8 text-[#705e50]">{r.letter_content||"Your letter will appear here."}</div><p className="mt-8 font-display text-xl italic">{r.signature||"With love, Abe ♡"}</p></article>
  <section className="mt-16"><div className="text-center"><p className="text-xs font-bold tracking-[.25em] text-[#a58b70]">THE MEMORY COLLECTION</p><h2 className="mt-3 font-display text-3xl">Evidence of Our Little Adventures</h2><p className="mt-3 text-sm text-[#9b8878]">Little moments, familiar faces, and memories worth keeping.</p></div>
   {data.photos.length===0?<p className="mt-10 text-center text-[#9b8878]">A few lovely memories will be placed here soon ♡</p>:<div className="mt-9 grid gap-5 sm:grid-cols-2">{data.photos.map(photo=><figure key={photo.id} className="card p-3"><div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#f5ead9]">{photo.url&&<img src={photo.url} alt={photo.caption||"A shared memory"} className="h-full w-full object-cover"/>}</div><figcaption className="px-2 pb-2 pt-4"><p className="font-display text-lg">{photo.caption}</p>{photo.description&&<p className="mt-1 text-sm text-[#9b8878]">{photo.description}</p>}</figcaption></figure>)}</div>}
  </section>
  <footer className="mt-20 rounded-3xl bg-[#f7eac5] px-6 py-12 text-center"><div className="text-4xl">💌</div><h2 className="mt-4 font-display text-3xl">That&apos;s All for This Little Investigation!</h2><p className="mx-auto mt-4 max-w-xl leading-7 text-[#806d5c]">{r.closing_message||"Turns out, the best discoveries aren't always mysteries. Sometimes, they're the people and moments we get to keep."}</p><p className="mt-7 font-display text-xl italic">{r.signature||"With love, Abe ♡"}</p><p className="mt-8 text-xs text-[#a58b70]">Created by Abe for DKasihpaham ♡</p></footer>
 </main>;
}
