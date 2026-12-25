import { Link } from 'react-router-dom';
import '../components/Css/Home.css';
import image from '../Images/luxury-bedroom.jpg';
import image1 from '../Images/arborek-island-atoll.jpg';
import image2 from '../Images/table-with-cheese-plate-pate.jpg';
import image3 from '../Images/rock-band.jpg';
import image4 from '../Images/customer.jpg';
import Lottie from "lottie-react";
import anime from "../Images/ship is sailing.json";
import { voyageImage } from "../services/voyageImages";

const Home = ({ voyages }) => {
  const featuredTrips = voyages.slice(0, 3);

  return (
    <>
      <div className="hero">
        <h1>Discover the Seven Seas</h1>
        <p>Luxury cruises to the most breathtaking destinations</p>
        {/* <Link to="/voyages" className="cta-button">Explore Voyages</Link> */}
   
                  <Lottie animationData={anime} loop={true}
                style={{ width: '400px', height: '300px' }}

                     />

      </div>

      <section className="featured-voyages">
        <div className="featured-header">
        
        </div>

        
        <div className="voyage-gallery">
          {featuredTrips.map(trip => (
            <div className="voyage-card" key={trip.id}>
              <img src={voyageImage(trip.image)} alt={trip.title} className="voyage-image" />
              <div className="voyage-caption">
                <h3>{trip.title}</h3>
                <p>{trip.duration} from ₹{Number(trip.price).toLocaleString('en-IN')}</p>
                <Link to="/booking" className="btn-small">View Details</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    

      <section className="benefits">
        <h2>Why Choose Us</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <img src={image} alt="Luxury cabin interior" />
            <h3>Luxury Accommodations</h3>
            <p>5-star cabins with ocean views</p>
          </div>

          <div className="benefit-card">
            <img src={image1} alt="Tropical island destination" />
            <h3>Exotic Destinations</h3>
            <p>Travel to the world's most beautiful locations</p>
          </div>

          <div className="benefit-card">
            <img src={image2} alt="Gourmet food presentation" />
            <h3>Gourmet Dining</h3>
            <p>World-class cuisines prepared by top chefs</p>
          </div>

          <div className="benefit-card">
            <img src={image3} alt="Live band performance" />
            <h3>Onboard Entertainment</h3>
            <p>Enjoy live shows, music, and themed nights</p>
          </div>

          <div className="benefit-card">
            <img src={image4} alt="Customer service representative" />
            <h3>24/7 Customer Support</h3>
            <p>We're here to assist you anytime, anywhere</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;