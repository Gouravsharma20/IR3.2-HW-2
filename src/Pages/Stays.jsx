
import {useParams} from "react-router-dom"

import Header from "../components/Header"

import Footer from "../components/Footer"

const FeaturedStays = ()=> {

    const {stayId} = useParams()

    const staysData = [{
    id:1,
    name:"Luxurious Taj Mahal",
    type:"Cottage",
    location:"Mountain View CA",
    rating:4.7,
    tagline:"Wake up to a breathtaking view of the Taj Mahal from this luxurious apartment",
    ammenities:["blacony","WiFi","golf"],
    price:150

},{
    id:2,
    name:"Cozy Retreat",
    type:"Cottage",
    location:"Mountain View CA",
    rating:4.4,
    tagline:"scape to nature with this cozy mountain retreat.",
    ammenities:["kitchen","WiFi","parking"],
    price:150


},{
    id:4,
    name:"Modern Loft in the City Center",
    type:"Cottage",
    location:"City View CA",
    rating:4.9,
    tagline:"Experience urban living at its finest with this modern loft",
    ammenities:["theater","WiFi","liabrary"],
    price:210

    

},{
    id:3,
    name:"Seaside Villa with Private Beach Access",
    type:"Cottage",
    location:"Sea View CA",
    rating:4.8,
    tagline:"Escape in a charming cottagenestled in the mountains",
    ammenities:["private beach","WiFi","sunglasses"],
    price:180



}]


const stayData = staysData.find(stay=>stay.id == stayId)

if (!stayData) return <h2>Stay not found!</h2>



return (
    <>
    <Header/>
    <main className="container py-4">
    <h1>{stayData.name}</h1>
    <p>Type:{stayData.type}</p>
    <p>Location:{stayData.location}</p>
    <p>Rating:{stayData.rating}</p>
    <p>{stayData.tagline}</p>
    <hr/>
    <h2>Amenities</h2>
    <ul>
  {stayData.ammenities?.map((item, index) => (
    <li key={index}>{item}</li>
  ))}
</ul>
    <p>Price:${stayData.price}/night</p>
    </main>
    <Footer/>
    </>
    
)



}  

export default FeaturedStays