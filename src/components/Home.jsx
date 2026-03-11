import "./Home.css"
import { Link } from "react-router-dom"

export default function Home(){
  return (
    <div className="home">

      <div className="home-overlay">
        <h1>Hotel Safari</h1>

        <p>Welcome to the most luxurious place you can ever visit</p>

        <button > <Link to="/Services">Explore More</Link></button>
      </div>

    </div>
  )
}