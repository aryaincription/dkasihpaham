 "use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function PinEntry() {
  const [digits,setDigits] = useState(Array(7).fill(""));
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  const refs = useRef<(HTMLInputElement|null)[]>([]);
  const router = useRouter();
  function update(index:number,value:string) {
    const digit = value.replace(/\D/g,"").slice(-1);
    const next=[...digits]; next[index]=digit; setDigits(next); setError("");
    if (digit && index<6) refs.current[index+1]?.focus();
    if (next.every(Boolean)) void submit(next.join(""));
  }
  function keyDown(index:number,e:React.KeyboardEvent<HTMLInputElement>) {
    if(e.key==="Backspace" && !digits[index] && index>0) refs.current[index-1]?.focus();
    if(e.key==="ArrowLeft" && index>0) refs.current[index-1]?.focus();
    if(e.key==="ArrowRight" && index<6) refs.current[index+1]?.focus();
  }
  function paste(e:React.ClipboardEvent) {
    const value=e.clipboardData.getData("text").replace(/\D/g,"").slice(0,7);
    if(value.length){e.preventDefault();const next=Array(7).fill("");[...value].forEach((d,i)=>next[i]=d);setDigits(next);refs.current[Math.min(value.length,6)]?.focus();if(value.length===7)void submit(value);}
  }
  async function submit(pin:string) {
    if(pin.length!==7 || loading) return;
    setLoading(true);setError("");
    try {
      const response=await fetch("/api/unlock",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pin})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error || "Invalid code");
      router.push("/my-file");
    } catch { setError("Oopsie! That doesn't seem to be your key. Try again, detective!");setDigits(Array(7).fill(""));refs.current[0]?.focus(); }
    finally {setLoading(false);}
  }
  return <div className="mt-7">
    <div className="flex justify-center gap-2 sm:gap-3" onPaste={paste}>
      {digits.map((digit,i)=><input key={i} ref={el=>{refs.current[i]=el;}} className="input-pin" aria-label={`PIN digit ${i+1}`} inputMode="numeric" autoComplete="one-time-code" maxLength={1} value={digit} onChange={e=>update(i,e.target.value)} onKeyDown={e=>keyDown(i,e)} />)}
    </div>
    {error && <p role="alert" className="mt-4 text-sm text-rose-600">{error}</p>}
    <button className="btn mt-7 min-w-44 disabled:opacity-60" disabled={loading || digits.some(d=>!d)} onClick={()=>submit(digits.join(""))}>{loading?"Unlocking...":"Unlock My File ✨"}</button>
  </div>;
}
