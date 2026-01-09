import { useState } from "react";
import InputField from "../../../components/common/inputfield/InputField";
import OptionInputBox from "../../../components/common/optioninputbox/OptionInputBox";
import formConfig from "../../../config/formConfig";

const CAPersonalInfo = ({ caData, setCaData }) => {
  const handleChange = (field, value) => {
    // Handle OptionInputBox differently since it returns an object
    if ((field === "icaiMemberStatus" || field === "practiceType") && value && value.target) {
      setCaData((prev) => ({ ...prev, [field]: value.target.value }));
    } else {
      setCaData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  // Separate handler for OptionInputBox to handle event object
  const handleOptionChange = (field, value) => {
    // If value is an object with target, extract the value
    const actualValue = value?.target?.value ? value.target.value : value;
    setCaData((prev) => ({ ...prev, [field]: actualValue }));
  };

  return (
    <div className="profile-section">
      <div className="profile-section-title">Personal Information</div>

      {/* ROW 1 */}
      <div className="form-row-4">
        <InputField
          label={formConfig.signin.fullname.label}
          name="name"
          value={caData.name || ""}
          onChange={(e) => handleChange("name", e.target.value)}
          validationType="NAME"
          max={50}
          required
        />

        <InputField
          label={formConfig.signin.mobileno.label}
          name="phone"
          value={caData.phone || ""}
          onChange={(e) => handleChange("phone", e.target.value)}
          validationType="MOBILE"
          max={10}
          required
        />

        <InputField
          label={formConfig.signin.email.label}
          name="email"
          value={caData.email || ""}
          onChange={(e) => handleChange("email", e.target.value)}
          validationType="EMAIL"
          max={100}
          required
        />

        <InputField
          label={formConfig.caprofile.caRegNo.label}
          name="caRegNo"
          value={caData.caRegNo || ""}
          onChange={(e) => handleChange("caRegNo", e.target.value)}
          max={30}
          required
        />
      </div>

      {/* ROW 2 */}
      <div className="form-row-4">
        <InputField
          label={formConfig.signin.password.label}
          type="password"
          name="password"
          value={caData.password || ""}
          onChange={(e) => handleChange("password", e.target.value)}
          required
        />

        <InputField
          label={formConfig.signin.confirmPassword.label}
          type="password"
          name="confirmPassword"
          value={caData.confirmPassword || ""}
          onChange={(e) => handleChange("confirmPassword", e.target.value)}
          required
        />

        <InputField
          label={formConfig.caprofile.yearsofenrollment.label}
          name="enrollmentYear"
          value={caData.enrollmentYear || ""}
          onChange={(e) => handleChange("enrollmentYear", e.target.value)}
          validationType="NUMBER_ONLY"
          max={4}
          required
        />

        <OptionInputBox
          label={formConfig.caprofile.membershipStatus.label}
          name="icaiMemberStatus"
          value={caData.icaiMemberStatus || ""}
          onChange={(value) => handleOptionChange("icaiMemberStatus", value)}
          options={[
            { label: "Active", value: "Active" },
            { label: "Inactive", value: "Inactive" },
          ]}
          required
        />
      </div>

      {/* ROW 3 */}
      <div className="form-row-4">
        <OptionInputBox
          label={formConfig.caprofile.practiceType.label}
          name="practiceType"
          value={caData.practiceType || ""}
          onChange={(value) => handleOptionChange("practiceType", value)}
          options={[
            { label: "Individual", value: "Individual" },
            { label: "Firm", value: "Firm" },
            { label: "Audit", value: "Audit" },
            { label: "Tax", value: "Tax" },
          ]}
          required
        />

        <InputField
          label={formConfig.caprofile.firmName.label}
          name="firmName"
          value={caData.firmName || ""}
          onChange={(e) => handleChange("firmName", e.target.value)}
          max={100}
        />

        <InputField
          label="ICAI Member No"
          name="icaiMemberNo"
          value={caData.icaiMemberNo || ""}
          onChange={(e) => handleChange("icaiMemberNo", e.target.value)}
          max={50}
          required
        />

        <InputField
          label={formConfig.caprofile.aadhaar.label}
          name="aadharNo"
          value={caData.aadharNo || ""}
          onChange={(e) => handleChange("aadharNo", e.target.value)}
          validationType="NUMBER_ONLY"
          max={12}
          required
        />
      </div>
    </div>
  );
};

export default CAPersonalInfo;