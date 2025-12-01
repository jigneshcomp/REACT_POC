import axios from "axios";
import  { useEffect, useState } from "react";
import images from './images.json';
import { useNavigate } from "react-router-dom";
/**
 * Resort Amenity Search Widget
 * ---------------------------------
 * Drop this component anywhere in your site/app.
 * - No external deps beyond React + Tailwind.
 * - Replace SAMPLE_AMENITIES with your real data or pass via props.
 * - Emits no network calls; pure client-side filter/search.
 * - Thumbnail images are SMALL (48x48) and use inline SVG placeholders by default.
 *
 * Usage:
 *   <ResortAmenitySearchWidget amenities={myAmenitiesArray} onSelect={(amenity) => ...} />
 *
 * Amenity shape:
 *   {
 *     id: string;
 *     name: string;
 *     description?: string;
 *     category: "Dining"|"Wellness"|"Activities"|"Family"|"Events"|"Accessibility"|string;
 *     tags?: string[]; // e.g., ["pool", "spa", "kids"]
 *     hours?: string; // e.g., "7:00 AM â€“ 9:00 PM"
 *     price?: "Free"|"$"|"$$"|"$$$"|string;
 *     imageUrl?: string; // small image (recommended 48x48 to 96x96)
 *     location?: string; // e.g., "Main Tower, Level 2"
 *   }
 */

export type Amenity = {
  id: string;
  name: string;
  description?: string;
  category: string;
  tags?: string[];
  hours?: string;
  price?: string;
  imageUrl?: string;
  location?: string;
};

type Props = {
  title?: string;
  amenities?: Amenity[];
  onSelect?: (amenity: Amenity) => void;
};


function tinyPlaceholder(name: string, size = 48) {
  const initial = (name?.trim()?.[0] || "R").toUpperCase();
  const svg = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>` +
      `<rect width='100%' height='100%' fill='#f2f2f2'/>` +
      `<text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Inter, ui-sans-serif, system-ui' font-size='${
        size * 0.5
      }' fill='#555'>${initial}</text>` +
    `</svg>`
  );
  return `data:image/svg+xml;charset=utf-8,${svg}`;
}

const CATEGORIES = [
  "All",
  "Activities",
  "Wellness",
  "Dining",
  "Family",
  "Events",
  "Accessibility",
];

export default function ResortAmenitySearchWidget({
  title = "Find Resort Amenities",
  onSelect,
}: Props) {
  const [query, setQuery] = useState("");
  const [onlyFree, setOnlyFree] = useState(false);
  const [results,setResults]=useState<Amenity[]>([]);
  const navigate = useNavigate();

  const url =process.env.REACT_APP_REACT_AMENITIES_URL|| "";
  const BASE_URL = process.env.REACT_APP_CMS_IMAGES_BASE_URL;  



    useEffect(() => {
      console.log(url)
      const delayDebounce = setTimeout(() =>{
    if (query !== "" && query !== "All") {
      fetch(`${url}/search?query=${query}&onlyFree=${onlyFree}`)
        .then((res) => res.json())
        .then((data) => setResults(data))
        .catch((err) => console.error("Error fetching amenities:", err));
    }
    else {
      axios.get(url).then((res)=>{
        setResults(res.data)
        console.log("amenities",res.data);
      }).catch((err)=>{
        console.error("Error fetching amenities:",err)
      })
            }
          },500);
      
      return () => clearTimeout(delayDebounce);
  }, [url,query,onlyFree]);
console.log("results",results);
 const  bookAmenities=(id:any)=>{
navigate(`/book-amenities/${id}`);
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6 bg-white">
         <img
          src={BASE_URL + images.bannerImage[0].url}
          alt="Resort Amenities"
          className="w-full h-60 sm:h-50 rounded-2xl mb-5"
          
          
        />
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
      
          <div>
                  
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">{title}</h2>
            <p className="text-sm text-gray-500">Search by name, tag, or location. Filter by category or free amenities.</p>
          </div>
        </header>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <input
              type="text"
              inputMode="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search amenities"
              className="w-full rounded-xl border border-gray-300 focus:border-gray-400 focus:ring-2 focus:ring-gray-200 px-4 py-2.5 text-sm outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                aria-label="Clear search"
              >
                clear all
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-auto">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setQuery(c)}
                className={`px-3 py-2 rounded-xl border text-sm whitespace-nowrap transition ${
                  query === c
                    ? "bg-black text-white border-black"
                    : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <label className="inline-flex items-center gap-2 mb-4 select-none cursor-pointer">
          <input
            type="checkbox"
            checked={onlyFree}
            onChange={(e) => {
              setOnlyFree(e.target.checked)
            if(e.target.checked=== true){
              setQuery("Free")}
               else {
              setQuery(""); // reset when unchecked
                    }
            }}
            className="rounded border-gray-300 text-black focus:ring-black"
          />
          <span className="text-sm text-gray-700">Show only free amenities</span>
        </label>

        {/* Results */}
        <div className="divide-y divide-gray-100 border-t border-gray-100">
          {results.length === 0 && (
            
            <div className="py-10 text-center text-gray-500 text-sm">No amenities match your search.</div>
          )}

          {results.map((a) => (
    
            <button
              key={a.id}
              onClick={() => onSelect?.(a)}
              
              className="w-full text-left py-4 flex items-start gap-4 hover:bg-gray-50 focus:bg-gray-50 transition"
            >
              <img
                src={a.imageUrl || tinyPlaceholder(a.name, 48)}
                alt=""
                width={48}
                height={48}
                className="rounded-xl shrink-0 border h-[webkit-fill-available] w-[100px] border-gray-200 
                transition-transform duration-300 ease-in-out hover:scale-110"
                loading="lazy"
                decoding="async"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-medium text-gray-900 leading-tight">{a.name}</h3>
                  {a.category && (
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-900 text-white">{a.category}</span>
                  )}
                  {a.price && (
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700">{a.price}</span>
                  )}
                 
                </div>

                {a.description && (
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">{a.description}</p>
                )}

                <div className="mt-2 flex items-center gap-3 flex-wrap text-xs text-gray-500">
                  {a.location && (
                    <span className="inline-flex items-center gap-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 22s7-6.148 7-11a7 7 0 10-14 0c0 4.852 7 11 7 11z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                        <circle cx="12" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                      {a.location}
                    </span>
                  )}

                  {a.hours && (
                    <span className="inline-flex items-center gap-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M12 7v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      {a.hours}
                    </span>
                  )}

                  {a.tags && a.tags.length > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 10l-8 8-8-8 4-4h8l4 4z" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                      <span className="truncate max-w-[16rem]">{a.tags.join(", ")}</span>
                    </span>
                  )}
                </div>
                
              </div>
               {/* Right side: Book button */}
            
  {!a.price?.toLowerCase().includes("free") && (
     <div className="flex self-start mt-2">
    <div className="text-sm px-4 py-2 rounded-full bg-gray-900 text-white flex-shrink-0"
    onClick={()=>bookAmenities(a.id)}>
      Book
    </div>
   
    </div>
    
  )}
   
            </button>
           
          ))}
        </div>

        {/* Footer / helper text */}
        <div className="mt-4 text-[12px] text-gray-500">
          Tip: Try searching "vegan", "kids", "wheelchair", or "spa".
        </div>
      </div>

      {/* Embed hint (non-rendering comment):
         To integrate with your CMS or backend, bind the `amenities` prop to your data
         source and use `onSelect` to open a details modal or deep-link to the amenity page.
      */}
    </div>
  );
}