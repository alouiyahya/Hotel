import "./Services.css"
import tangerVilla from "./assets/Tanger-villa.webp"
import rabatvilla from "./assets/rabatvilla.webp"
import agadirVilla from "./assets/agadirVilla.webp"
import casablancahotel from "./assets/casablancahotel.webp"
import feshotel from "./assets/feshotel.webp"
import dakhlahotel from "./assets/dakhlahotel.webp"
import merakechhotel from "./assets/merakechhotel.webp"
export default function Services() {
    return (
        <div className="services">
            <h2 className="section-title">Our Sweets</h2>
            <div className="our-hoteles">
                <div className="our-hoteles-item">
                    <img src={casablancahotel} alt="" />
                    <p>Hotel Casablanca Safari</p>
                </div>
                <div className="our-hoteles-item">
                    <img src={rabatvilla} alt="" />
                    <p>Hotel Rabat Safari</p>
                </div>
                <div className="our-hoteles-item">
                    <img src={agadirVilla} alt="" />
                    <p>Hotel Agadir Safari</p>
                </div>
            </div>
            <div className="our-vilas">
                <div className="villas-item">
                    <img src={tangerVilla} alt="" />
                    <h3>Tanger vilas</h3>
                </div>
                <div className="villas-item">
                    <img src={feshotel} alt="" />
                    <h3>Fes vilas</h3>
                </div>
                <div className="villas-item">
                    <img src={dakhlahotel} alt="" />
                    <h3>Dakhla vilas</h3>
                </div>
                <div className="villas-item">
                    <img src={merakechhotel} alt="" />
                    <h3>Merakech vilas</h3>
                </div>
            </div>
        </div>
    )
}