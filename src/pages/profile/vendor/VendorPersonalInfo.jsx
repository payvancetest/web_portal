import InputField from "../../../components/common/inputfield/InputField";
import OptionInputBox from "../../../components/common/optioninputbox/OptionInputBox";

const VendorPersonalInfo = () => {
  return (
    <div className="profile-section">
      <div className="profile-section-title">
         Personal Information
      </div>

      {/* Row 1 */}
      <div className="form-row-4">
        <InputField label="Vendor / Business Name" />
        <InputField label="Mobile Number" validationType="MOBILE" />
        <InputField label="Email ID" validationType="EMAIL" />
        <InputField
          label="Years of Experience"
          validationType="NUMBER_ONLY"
        />
      </div>

      {/* Row 2 */}
      <div className="form-row-4">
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

        <InputField label="GST No" />
      </div>

      {/* Row 3 */}
      <div className="form-row-4">
        <InputField label="CIN No" />
        <InputField label="PAN No" />
        <InputField label="TAN No" />
        <InputField
          label="Aadhaar No"
          validationType="NUMBER_ONLY"
        />
      </div>
    </div>
  );
};

export default VendorPersonalInfo;
