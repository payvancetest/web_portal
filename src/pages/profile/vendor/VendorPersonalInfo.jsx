import InputField from "../../../components/common/inputfield/InputField";
import OptionInputBox from "../../../components/common/optioninputbox/OptionInputBox";

const VendorPersonalInfo = () => {
  return (
    <div className="profile-section">
      <h3>Vendor Personal Information</h3>

      <InputField label="Vendor / Business Name" />
      <InputField label="Mobile Number" validationType="MOBILE" />
      <InputField label="Email ID" validationType="EMAIL" />

      <InputField label="Password" type="password" />
      <InputField label="Confirm Password" type="password" />

      <OptionInputBox
        label="Vendor Type"
        options={[
          { label: "Individual", value: "INDIVIDUAL" },
          { label: "Proprietor", value: "PROPRIETOR" },
          { label: "Partnership", value: "PARTNERSHIP" },
          { label: "Company", value: "COMPANY" },
        ]}
      />

      <InputField label="Years of Experience" validationType="NUMBER_ONLY" />
      <InputField label="GST No" />
      <InputField label="CIN No" />
      <InputField label="PAN No" />
      <InputField label="TAN No" />
      <InputField label="Aadhaar No" validationType="NUMBER_ONLY" />
    </div>
  );
};

export default VendorPersonalInfo;
