import InputField from "../../../components/common/inputfield/InputField";

const BankDetails = () => {
  return (
    <div className="profile-section">
      <h3>Bank Details</h3>

      <InputField label="Bank Name" />
      <InputField label="Branch Name" />
      <InputField label="Account Number" validationType="ACCOUNT_NUMBER" />
      <InputField label="IFSC Code" validationType="IFSC_CODE" />
    </div>
  );
};

export default BankDetails;
