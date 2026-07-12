import "./FeaturedProperties.css";
import PropertyCard from "../PropertyCard/PropertyCard";
import properties from "../../data/properties";

function FeaturedProperties() {
  return (
    <section>
      <h2>Featured Rental Homes</h2>

      <div className="properties-grid">
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            city={property.city}
            state={property.state}
            price={property.price}
            bedrooms={property.bedrooms}
            bathrooms={property.bathrooms}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProperties;