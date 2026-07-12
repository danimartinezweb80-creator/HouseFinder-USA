import "./PropertyCard.css";

function PropertyCard(props) {
  return (
    <div className="property-card">
      <img
        src="https://via.placeholder.com/300x200"
        alt="Rental Home"
      />

      <h3>{props.city}, {props.state}</h3>

      <p className="price">{props.price}/month</p>

      <p>
        🛏️ {props.bedrooms} Bedrooms • 🚿 {props.bathrooms} Bathrooms
      </p>

      <p className="verified">✅ Verified Listing</p>

      <button>View Details</button>
    </div>
  );
}

export default PropertyCard;