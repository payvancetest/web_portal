import InputField from "../../../components/common/inputfield/InputField";
import OptionInputBox from "../../../components/common/optioninputbox/OptionInputBox";

const CAPersonalInfo = () => {
  return (
    <div className="profile-section">
      <div className="profile-section-title">Personal Information</div>

      {/* Row 1 */}
      <div className="form-row-4">
        <InputField label="Full Name" />
        <InputField label="Mobile Number" validationType="MOBILE" />
        <InputField label="Email ID" validationType="EMAIL" />
        <InputField label="CA Registration Number" />
      </div>

      {/* Row 2 */}
      <div className="form-row-4">
        <InputField label="Password" type="password" />
        <InputField label="Confirm Password" type="password" />
        <InputField
          label="Years of Enrollment"
          validationType="NUMBER_ONLY"
        />

        <OptionInputBox
          label="ICAI Membership Status"
          options={[
            { label: "Active", value: "ACTIVE" },
            { label: "Inactive", value: "INACTIVE" },
          ]}
        />
      </div>

      {/* Row 3 */}
      <div className="form-row-4">
        <OptionInputBox
          label="Type of Practice"
          options={[
            { label: "Individual", value: "INDIVIDUAL" },
            { label: "Firm", value: "FIRM" },
          ]}
        />

        <InputField label="Firm Name (if applicable)" />
        <InputField label="CA Certificate / ICAI Membership Proof No" />
        <InputField
          label="Aadhaar Number (or other ID proof)"
          validationType="NUMBER_ONLY"
        />
      </div>
    </div>
  );
};

export default CAPersonalInfo;
