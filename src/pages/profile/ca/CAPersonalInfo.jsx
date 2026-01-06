import InputField from "../../../components/common/inputfield/InputField";
import OptionInputBox from "../../../components/common/optioninputbox/OptionInputBox";

const CAPersonalInfo = () => {
  return (
    <div className="profile-section">
      <h3>CA Personal Information</h3>

      <InputField label="Full Name" />
      <InputField label="Mobile Number" validationType="MOBILE" />
      <InputField label="Email ID" validationType="EMAIL" />

      <InputField label="Password" type="password" />
      <InputField label="Confirm Password" type="password" />

      <InputField label="CA Registration Number" />
      <InputField label="Years of Enrollment" validationType="NUMBER_ONLY" />

      <OptionInputBox
        label="ICAI Membership Status"
        options={[
          { label: "Active", value: "ACTIVE" },
          { label: "Inactive", value: "INACTIVE" },
        ]}
      />

      <OptionInputBox
        label="Type of Practice"
        options={[
          { label: "Individual", value: "INDIVIDUAL" },
          { label: "Firm", value: "FIRM" },
        ]}
      />

      <InputField label="Firm Name (if applicable)" />
      <InputField label="CA Certificate / ICAI Proof No" />
      <InputField label="Aadhaar Number" validationType="NUMBER_ONLY" />
    </div>
  );
};

export default CAPersonalInfo;
