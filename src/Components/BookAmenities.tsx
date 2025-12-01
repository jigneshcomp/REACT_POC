import { useEffect, useState } from "react";
import { Amenity } from "./ResortAmenitySearchWidget";
import axios from "axios";
import { useParams } from "react-router-dom";
import './Style/BookAmenities.css';
import { useForm } from "react-hook-form";
interface BookFormData {
    firstName:string;
    lastName:string;
    email:string;
    no_ofGuests:number;
    totalPrice:number;
   
}

interface BookAmenitiesProps {

    title?: string;
    maxGuests?: number;
    totalPrice?: number;
    onSelect?: (amenity: Amenity) => void;
}

export default function BookAmenities( {
      title = "Book Resort Amenity",
      onSelect,
      maxGuests = 10
       
}: BookAmenitiesProps) {
    const id=useParams<{ id: string }>().id;
    console.log("Amenity ID:", id);
    const [bookResults,setBookResults]=useState<Amenity | undefined>(undefined);
    const [formData, setFormData] = useState<BookFormData>({
        firstName: '',
        lastName: '',
        email: '',
        no_ofGuests: 1,
        totalPrice: 0
    });
    const {register,handleSubmit,formState:{errors}}=useForm<BookFormData>();

const url =process.env.REACT_APP_REACT_AMENITIES_URL|| "";
  const BASE_URL = process.env.REACT_APP_CMS_IMAGES_BASE_URL||"";  
    useEffect(() => {
    
    if (!id) return;
    axios.get<Amenity>(`${url}/${id}`).then((res) => setBookResults(res.data));

   

  }, [id]);
  useEffect(() => {
  if (bookResults?.price) {
    const pricePerGuest = Number(bookResults.price.replace(/\D/g, "")) || 0;
    setFormData((prev) => ({
      ...prev,
      totalPrice: pricePerGuest, // initial total price for 1 guest
    }));
  }
}, [bookResults]);
    const onSubmit=()=>{

    }
    return (
      
            <div className="w-full max-w-3xl mx-auto">
                
      <div className="rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6 bg-white">
        {
            bookResults && (
                
               <img
          src={bookResults?.imageUrl}
          alt="Resort Amenity"
          className="w-full h-80 sm:h-50 rounded-2xl mb-5"
          
          
        />
            )
                    

        }
        
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
      
          <div>
                  
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">{title}</h2>
          </div>
        </header>
        <div className="resort-container">
            
            <div>
                <h3 className="text-xl font-bold">Details</h3>
            {
                bookResults && (
                    <div>
                        <h2>Category: {bookResults.category} </h2>
                        <h4>Name: {bookResults.name}</h4>
                        <div className="max-w-full">
                        <p className="break-words">Description: {bookResults.description}</p>
                        </div>
                        <p>Price: {bookResults.price}</p>
                        
                        
                       
                        </div>
                        )

            }
</div>
<form className="mt-4 max-w-md space-y-10" onSubmit={ handleSubmit(onSubmit)} >
  {/* First Name */}
  <div className="flex flex-col">
    <label htmlFor="firstName" className="mb-3 font-semibold text-gray-700">
      First Name
    </label>
    <input
      id="firstName"
        {...register("firstName",{required:true})}
      name="firstName"
      type="text"
      placeholder="Enter your first name"
      className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    
    />
    {errors.firstName && <span className="text-red-500">First name is required </span>}
  </div>

  {/* Last Name */}
  <div className="flex flex-col">
    <label htmlFor="lastName" className="mb-3 font-semibold text-gray-700">
      Last Name
    </label>
    <input
      id="lastName"
      {...register("lastName",{required:true})}
      name="lastName"
      type="text"
      placeholder="Enter your last name"
      className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    {errors.lastName && <span className="text-red-500">Last Name is required</span>}
  </div>
  {/* phone number */}
   <div className="flex flex-col">
    <label htmlFor="phoneno" className="mb-3 font-semibold text-gray-700">
      Phone Number
    </label>
    <input
      id="phoneno"
      name="number"
      type="ohoneno"
      placeholder="Enter your phone number"
      className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Email */}
  <div className="flex flex-col">
    <label htmlFor="email" className="mb-3 font-semibold text-gray-700">
      Email
    </label>
    <input
      id="email"
      name="email"
      type="email"
      placeholder="Enter your email"
      className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <label htmlFor="no_ofGuests" className="mb-3 pr-5 font-semibold text-gray-700">
        Number of Guests
      </label>
      <select
        id="no_ofGuests"
        name="no_ofGuests"
        value={formData.no_ofGuests}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            no_ofGuests: Number(e.target.value),
            totalPrice: Number(e.target.value) * Number(bookResults?.price?.replace(/\D/g, ""))
            // example price calculation
          }))
        }
        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {
            Array.from({length: maxGuests}, (_, i) => i + 1).map((i)=>{
         return <option key={i} value={i}>{i}</option>
            })
        }
      </select>
      <p className="mt-2 font-semibold text-gray-700">
    Total Price: ${formData.totalPrice}
  </p>


  <button
    type="submit"
    className="w-60  bg-black text-white p-2 rounded-md"
  >
    Book
  </button>
</form>
        </div>
        </div>
        
        </div>
      
    );
}