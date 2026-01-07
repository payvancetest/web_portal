import InputField from "../../../components/common/inputfield/InputField";

const BankDetails = () => (
  <div className="profile-section">
    <div className="profile-section-title">Bank Details</div>

    <div className="form-row-4">
      <InputField label="Bank Name" />
      <InputField label="Branch Name" />
      <InputField label="Account Number" />
      <InputField label="IFSC Code" />
    </div>
  </div>
);

export default BankDetails;
