import { useEffect, useState, useRef } from "react";
import { addCar, editCar, validateMileage } from "../api/vehicleApi";
import "../styles/CarForm.css";
import ConfirmationModal from "./ConfirmationModal";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

function CarForm({ onCancel, onSave, editingCarForm, carId }) {

    const [brand, setBrand] = useState("");
    const [model, setModel] = useState("");
    const [year, setYear] = useState("");
    const [colour, setColour] = useState("");
    const [currentMileage, setCurrentMileage] = useState("");
    const [image, setImage] = useState(null);
    const [removeImage, setRemoveImage] = useState(false);
    const [imagePreview, setImagePreview] = useState("/images/generic_car.png");
    const [imageName, setImageName] = useState("");
    const [showSaveConfrimation, setShowSaveConfirmation] = useState(false);
    const [showUnsavedConfirmation, setShowUnsavedConfirmation] = useState(false);
    const [errors, setErrors] = useState({});
    const [shake, setShake] = useState(false);
    const imagePreviewUrl = useRef(null);

    useEffect(() => {

        if (editingCarForm != null) {
            setBrand(editingCarForm.brand);
            setModel(editingCarForm.model);
            setYear(editingCarForm.year);
            setColour(editingCarForm.colour);
            setCurrentMileage(editingCarForm.currentMileage);
            setImage(null);
            setRemoveImage(false);
            setImageName("");

            if (editingCarForm.carImageUrl) {
                const imageUrl = editingCarForm.carImageUrl;

                setImagePreview(
                    imageUrl.startsWith("/uploads/")
                        ? `${API_BASE_URL}${imageUrl}`
                        : imageUrl
                );
            } else {
                setImagePreview("/images/generic_car.png");
            }

        } else {
            setBrand("");
            setModel("");
            setYear("");
            setColour("");
            setCurrentMileage("");
            setImage(null);
            setRemoveImage(false);
            setImagePreview("/images/generic_car.png");
            setImageName("");
        }

    }, [editingCarForm])

    useEffect(() => {

        return () => {

            // Clean up the temporary image preview URL.
            if (imagePreviewUrl.current) {
                URL.revokeObjectURL(imagePreviewUrl.current);
            }
        };

    }, []);

    async function handleClickSave() {
        const validationErrors = {};

        function validateBrand() {
            if (brand.trim() == "") {
                validationErrors.brand = "Brand cannot be empty";
            }
        }

        function validateModel() {
            if (model.trim() == "") {
                validationErrors.model = "Model cannot be empty";
            }
        }

        function validateYear() {
            if (!year) {
                validationErrors.year = "Year cannot be empty";
            } else if (Number(year) > new Date().getFullYear()) {
                validationErrors.year = "Year cannot be in the future";
            }
        }

        function validateColour() {
            if (colour.trim() == "") {
                validationErrors.colour = "Colour cannot be empty";
            }
        }

        function validateCurrentMileage() {
            if (!currentMileage) {
                validationErrors.currentMileage = "Mileage cannot be empty";
            }
        }

        if (editingCarForm != null) {

            validateColour();
            validateCurrentMileage();

        } else {

            validateBrand();
            validateModel();
            validateYear();
            validateColour();
            validateCurrentMileage();
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            triggerShake();
            return;
        }

        try {
            if (editingCarForm != null) {
                await validateMileage(carId, currentMileage);
            }
            setShowSaveConfirmation(true);
        } catch (error) {
            console.error("Error caught: " + error.message);
            setErrors(error.errors ? error.errors : { general: error.message });
            triggerShake();
        }
    }

    function triggerShake() {
        setShake(true);
        setTimeout(() => {
            setShake(false);
        }, 400);
    }

    async function saveChanges() {
        setErrors({});
        try {
            if (editingCarForm != null) {

                const carFormData = new FormData();
                carFormData.append("colour", colour);
                carFormData.append("currentMileage", currentMileage);

                if (image) {
                    carFormData.append("image", image);
                }

                if (removeImage) {
                    carFormData.append("removeImage", "true");
                }

                await editCar(carId, carFormData);

            } else {

                const carFormData = new FormData();
                carFormData.append("brand", brand);
                carFormData.append("model", model);
                carFormData.append("year", year);
                carFormData.append("colour", colour);
                carFormData.append("currentMileage", currentMileage);

                if (image) {
                    carFormData.append("image", image);
                }

                if (removeImage) {
                    carFormData.append("removeImage", "true");
                }

                await addCar(carFormData);
            }
            onSave();

        } catch (error) {
            console.error("Error caught: " + error.message);
            setErrors(error.errors ? error.errors : { general: error.message });
            triggerShake();
            throw error;
        }
    }

    return (
        <form className="car-form">

            <div className="form-container">

                <h2 className="car-form-heading" style={{ color: "black" }}>{editingCarForm ? "Edit your car" : "Add a new car"}</h2>

                <div className="car-form-content">

                    <div className="car-details-fields">

                        <label className="form-field">Brand
                            <input type="text"
                                className={errors.brand ? (shake ? `input-error input-shake` : "input-error") : ""}
                                placeholder="eg. Toyota"
                                name="brand"
                                disabled={editingCarForm != null}
                                value={brand}
                                onChange={(event) => setBrand(event.target.value)} />

                            {errors.brand && (
                                <span className="field-error">
                                    {errors.brand}
                                </span>
                            )}
                        </label>

                        <label className="form-field">Model
                            <input type="text"
                                className={errors.model ? (shake ? `input-error input-shake` : "input-error") : ""}
                                placeholder="eg. Corolla"
                                name="model"
                                disabled={editingCarForm != null}
                                value={model}
                                onChange={(event) => setModel(event.target.value)} />

                            {errors.model && (
                                <span className="field-error">
                                    {errors.model}
                                </span>
                            )}

                        </label>

                        <label className="form-field">Year
                            <input type="number"
                                className={errors.year ? (shake ? `input-error input-shake` : "input-error") : ""}
                                placeholder="eg. 2020"
                                name="year"
                                min="1886"
                                max="2099"
                                disabled={editingCarForm != null}
                                value={year}
                                onChange={(event) => setYear(event.target.value)} />

                            {errors.year && (
                                <span className="field-error">
                                    {errors.year}
                                </span>
                            )}
                        </label>

                        <label className="form-field">Colour
                            <input type="text"
                                className={errors.colour ? (shake ? `input-error input-shake` : "input-error") : ""}
                                placeholder="eg. White"
                                name="colour"
                                value={colour}
                                onChange={(event) => setColour(event.target.value)} />

                            {errors.colour && (
                                <span className="field-error">
                                    {errors.colour}
                                </span>
                            )}
                        </label>

                        <label className="form-field">Current Mileage
                            <input type="number"
                                className={errors.currentMileage ? (shake ? `input-error input-shake` : "input-error") : ""}
                                placeholder="eg. 20,345"
                                name="currentMileage"
                                min="1"
                                value={currentMileage}
                                onChange={(event) => setCurrentMileage(event.target.value)} />

                            {errors.currentMileage && (
                                <span className="field-error">
                                    {errors.currentMileage}
                                </span>
                            )}
                        </label>
                    </div>

                    <div className="car-image-section">

                        <span className="image-label">Car Image</span>

                        <div className="picture-selection">

                            <label className="choose-picture">
                                Choose picture (Optional)
                                <input
                                    type="file"
                                    name="image"
                                    accept="image/*"
                                    onChange={(event) => {
                                        const selectedImage = event.target.files[0];

                                        if (selectedImage) {

                                            // Clean up the previous temporary preview URL.
                                            if (imagePreviewUrl.current) {
                                                URL.revokeObjectURL(imagePreviewUrl.current);
                                            }

                                            // Create a temporary URL for the newly selected image.
                                            const previewUrl = URL.createObjectURL(selectedImage);

                                            imagePreviewUrl.current = previewUrl;

                                            setImage(selectedImage);
                                            setImageName(selectedImage.name);
                                            setImagePreview(previewUrl);
                                            setRemoveImage(false);
                                        }
                                    }}
                                />
                            </label>

                            <span className="image-name">
                                {imageName || (editingCarForm?.carImageUrl ? "Current image" : "No image selected")}
                            </span>

                        </div>

                        <img
                            src={imagePreview}
                            alt="Current car"
                            className="current-car-image"
                        />
                        {(editingCarForm?.carImageUrl || image) && !removeImage && (
                            <button
                                className="remove-picture"
                                type="button"
                                onClick={() => {
                                    setImage(null);
                                    setRemoveImage(true);
                                    setImagePreview("/images/generic_car.png");
                                    setImageName("");
                                }}
                            >
                                Remove image
                            </button>
                        )}
                    </div>
                </div>

                <div className="form-buttons">
                    <button className="form-button" type="button" onClick={handleClickSave}>{editingCarForm ? "Save changes" : "Add car"}</button>
                    <button className="form-button cancel" type="button" onClick={() => setShowUnsavedConfirmation(true)}>Cancel</button>
                </div>
            </div>

            {showSaveConfrimation && (
                <ConfirmationModal
                    title="Save changes?"
                    message="Are you sure you want to save your new changes?"
                    confirmText="Yes"
                    cancelText="No"
                    variant="save"
                    onConfirm={saveChanges}
                    onCancel={() => setShowSaveConfirmation(false)}
                />
            )}

            {showUnsavedConfirmation && (
                <ConfirmationModal
                    title="Cancel unsaved changes?"
                    message="Are you sure you want to cancel any unsaved changes?"
                    confirmText="Yes"
                    cancelText="No"
                    variant="cancel"
                    onConfirm={() => onCancel()}
                    onCancel={() => setShowUnsavedConfirmation(false)}
                />
            )}
        </form>
    );
}

export default CarForm;