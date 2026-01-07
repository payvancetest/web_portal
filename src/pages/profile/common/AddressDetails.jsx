import InputField from "../../../components/common/inputfield/InputField";

const AddressDetails = () => {
  return (
    <div className="profile-section">
      <div className="profile-section-title">Address Details</div>

      {/* Row 1 */}
      <div className="form-row-4">
        <InputField label="House / Building No" />
        <InputField label="House / Building Name" />
        <InputField label="Road / Area / Place" />
        <InputField label="Landmark" />
      </div>

      {/* Row 2 */}
      <div className="form-row-4">
        <InputField label="Country" />
        <InputField label="Pincode" validationType="NUMBER_ONLY" />
        <InputField label="City" />
        <InputField label="Village" />
      </div>

      {/* Row 3 */}
      <div className="form-row-4">
        <InputField label="Taluka" />
        <InputField label="District" />
        <InputField label="State" />
        <InputField label="Post Office" />
      </div>
    </div>
  );
};

export default AddressDetails;
