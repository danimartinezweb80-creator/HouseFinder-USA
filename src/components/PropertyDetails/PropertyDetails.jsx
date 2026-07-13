import "./PropertyDetails.css";
import { useParams } from "react-router-dom";
import properties from "../../data/properties";

function PropertyDetails() {
  const { id } = useParams();

  const property = properties.find(
    (property) => property.id === Number(id)
  );

  if (!property) {
    return <h2>Property not found.</h2>;
  }

  return (
    <div className="property-details">
      <img
        src={property.image}
        alt={property.city}
        className="property-image"
      />

      <h1>{property.city}, {property.state}</h1>

      <p><strong>ZIP Code:</strong> {property.zipCode}</p>

      <p><strong>Rent:</strong> {property.price}/month</p>

      <p><strong>Bedrooms:</strong> {property.bedrooms}</p>

      <p><strong>Bathrooms:</strong> {property.bathrooms}</p>

      <p>{property.description}</p>

      <div className="property-buttons">
        <button>Reserve Viewing</button>
        <button>Contact Landlord</button>
      </div>
    </div>
  );
}

export default PropertyDetails;