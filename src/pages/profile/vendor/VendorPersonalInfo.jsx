import { useState } from "react";
import InputField from "../../../components/common/inputfield/InputField";
import OptionInputBox from "../../../components/common/optioninputbox/OptionInputBox";
import { formConfig } from "../../../config/formConfig";

const VendorPersonalInfo = ({ vendorData, setVendorData }) => {
  const handleChange = (name, value) => {
    // Handle OptionInputBox differently since it returns an object
    if (name === "vendorType" && value && value.target) {
      setVendorData((prev) => ({ ...prev, [name]: value.target.value }));
    } else {
      setVendorData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Alternatively, you can fix the OptionInputBox onChange handler directly
  const handleOptionChange = (value) => {
    // If value is an object with target, extract the value
    const actualValue = value?.target?.value ? value.target.value : value;
    setVendorData((prev) => ({ ...prev, vendorType: actualValue }));
  };

  return (
    <div className="profile-section">
      <div className="profile-section-title">Personal Information</div>

      {/* Row 1 */}
      <div className="form-row-4">
        <InputField
          label={formConfig.vendorprofile.vendorname.label}
          name="businessName"
          value={vendorData.businessName || ""}
          onChange={(e) => handleChange("businessName", e.target.value)}
          validationType="ALPHABETS_AND_SPACE"
          max={100}
          required
        />

        <InputField
          label={formConfig.signin.mobileno.label}
          name="mobile"
          value={vendorData.mobile || ""}
          onChange={(e) => handleChange("mobile", e.target.value)}
          validationType="MOBILE"
          max={10}
          required
        />

        <InputField
          label={formConfig.signin.email.label}
          name="email"
          value={vendorData.email || ""}
          onChange={(e) => handleChange("email", e.target.value)}
          validationType="EMAIL"
          required
        />

        <InputField
          label={formConfig.vendorprofile.yearofexperience.label}
          name="yearsOfExperience"
          value={vendorData.yearsOfExperience || ""}
          onChange={(e) => handleChange("yearsOfExperience", e.target.value)}
          validationType="NUMBER_ONLY"
          max={2}
          required
        />
      </div>

      {/* Row 2 */}
      <div className="form-row-4">
        <InputField
          label={formConfig.signin.password.label}
          type="password"
          name="password"
          value={vendorData.password || ""}
          onChange={(e) => handleChange("password", e.target.value)}
          required
          validationType="PASSWORD"
        />

        <InputField
          label={formConfig.signin.confirmPassword.label}
          type="password"
          name="confirmPassword"
          value={vendorData.confirmPassword || ""}
          onChange={(e) => handleChange("confirmPassword", e.target.value)}
          required
          validationType="PASSWORD"
        />

        {/* Fixed OptionInputBox with proper onChange handler */}
        <OptionInputBox
          label={formConfig.vendorprofile.vendortype.label}
          name="vendorType"
          value={vendorData.vendorType || ""}
          onChange={handleOptionChange}
          options={[
            { label: "Individual", value: "INDIVIDUAL" },
            { label: "Proprietor", value: "PROPRIETOR" },
            { label: "Partnership", value: "PARTNERSHIP" },
            { label: "Company", value: "COMPANY" },
          ]}
          required
        />

        <InputField
          label={formConfig.vendorprofile.gstno.label}
          name="gstNo"
          value={vendorData.gstNo || ""}
          onChange={(e) => handleChange("gstNo", e.target.value)}
          required
        />
      </div>

      {/* Row 3 */}
      <div className="form-row-4">
        <InputField
          label={formConfig.vendorprofile.cinno.label}
          name="cinNo"
          value={vendorData.cinNo || ""}
          onChange={(e) => handleChange("cinNo", e.target.value)}
          validationType="REGISTRATION_NO"
          required
        />

        <InputField
          label={formConfig.vendorprofile.panno.label}
          name="panNo"
          value={vendorData.panNo || ""}
          onChange={(e) => handleChange("panNo", e.target.value)}
          validationType="PAN"
          required
        />

        <InputField
          label={formConfig.vendorprofile.tanno.label}
          name="tanNo"
          value={vendorData.tanNo || ""}
          onChange={(e) => handleChange("tanNo", e.target.value)}
          validationType="TAN"
          required
        />

        <InputField
          label={formConfig.caprofile.aadhaar.label}
          name="aadhaarNo"
          value={vendorData.aadhaarNo || ""}
          onChange={(e) => handleChange("aadhaarNo", e.target.value)}
          validationType="NUMBER_ONLY"
          required
        />
      </div>
    </div>
  );
};

export default VendorPersonalInfo;