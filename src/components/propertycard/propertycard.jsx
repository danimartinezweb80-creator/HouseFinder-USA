import "./PropertyCard.css";
import { Link } from "react-router-dom";

function PropertyCard(props) {
  return (
    <div className="property-card">
      <img src={props.image} alt="Rental Home" />

      <h3>{props.city}, {props.state}</h3>

      <p className="price">{props.price}/month</p>

      <p>
        🛏️ {props.bedrooms} Bedrooms • 🚿 {props.bathrooms} Bathrooms
      </p>

      <p className="verified">✅ Verified Listing</p>

      <Link to={`/property/${props.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}

export default PropertyCard;