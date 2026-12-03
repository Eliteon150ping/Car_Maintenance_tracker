import "../styles/VehicleInfomationCard.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

function VehicleInformationCard({ brand, model, year, colour, currentMileage, onEdit, carImageUrl }) {

    return (
        <div className="vehicle-information">

            <div className="vehicle-info-content">
                <h3 className="vehicle-info">{year} {brand} {model}</h3>
                <p className="vehicle-colour">Colour: {colour}</p>
                <p className="vehicle-info-mileage">Mileage: {currentMileage?.toLocaleString()} km</p>
                <button className="vehicle-info-edit" type="button" onClick={onEdit}>Edit</button>
            </div>

            <img
                className="vehicle-info-image"
                src={
                    carImageUrl
                        ? (carImageUrl.startsWith("/uploads/")
                            ? `${API_BASE_URL}${carImageUrl}`
                            : carImageUrl)
                        : "/images/generic_car.png"
                }
                alt={`${year} ${brand} ${model}`}
            />

        </div>
    );
}

export default VehicleInformationCard;