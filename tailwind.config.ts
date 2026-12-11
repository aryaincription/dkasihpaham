import type { Config } from "tailwindcss";
const config: Config = { content:["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}"], theme:{extend:{colors:{paper:"#fffaf0",ink:"#59483d",blue:"#b9dff0",butter:"#f8e6a5",pink:"#f5cbd2",sage:"#cbd9c3"},fontFamily:{display:["Georgia","serif"]},boxShadow:{paper:"0 12px 35px rgba(89,72,61,.10)"}}},plugins:[] };
export default config;
