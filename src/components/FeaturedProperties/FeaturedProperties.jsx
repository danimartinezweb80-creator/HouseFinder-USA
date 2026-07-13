import "./FeaturedProperties.css";
import PropertyCard from "../propertycard/propertycard";
import properties from "../../data/properties";

function FeaturedProperties({ searchTerm }) {
  const filteredProperties = properties.filter((property) => {
    return (
      property.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.zipCode.includes(searchTerm)
    );
  });

  return (
    <section>
      <h2>Featured Rental Homes</h2>

      <div className="properties-grid">
        {filteredProperties.map((property) => (
          <PropertyCard
            key={property.id}
            id={property.id}
            image={property.image}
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