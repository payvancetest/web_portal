import { useState } from "react";
import InputField from "../../../components/common/inputfield/InputField";
import OptionInputBox from "../../../components/common/optioninputbox/OptionInputBox";

const VendorPersonalInfo = () => {
  const [vendorData, setVendorData] = useState({
    businessName: "",
    mobile: "",
    email: "",
    yearsOfExperience: "",
    password: "",
    confirmPassword: "",
    vendorType: "",
    gstNo: "",
    cinNo: "",
    panNo: "",
    tanNo: "",
    aadhaarNo: "",
  });

  const handleChange = (name, value) => {
    setVendorData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="profile-section">
      <div className="profile-section-title">Personal Information</div>

      {/* Row 1 */}
      <div className="form-row-4">
        <InputField
          label="Vendor / Business Name"
          name="businessName"
          value={vendorData.businessName}
          onChange={(e) => handleChange("businessName", e.target.value)}
        />

        <InputField
          label="Mobile Number"
          name="mobile"
          value={vendorData.mobile}
          onChange={(e) => handleChange("mobile", e.target.value)}
          validationType="MOBILE"
        />

        <InputField
          label="Email ID"
          name="email"
          value={vendorData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          validationType="EMAIL"
        />

        <InputField
          label="Years of Experience"
          name="yearsOfExperience"
          value={vendorData.yearsOfExperience}
          onChange={(e) => handleChange("yearsOfExperience", e.target.value)}
          validationType="NUMBER_ONLY"
        />
      </div>

      {/* Row 2 */}
      <div className="form-row-4">
        <InputField
          label="Password"
          type="password"
          name="password"
          value={vendorData.password}
          onChange={(e) => handleChange("password", e.target.value)}
        />

        <InputField
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          value={vendorData.confirmPassword}
          onChange={(e) => handleChange("confirmPassword", e.target.value)}
        />

        <OptionInputBox
          label="Vendor Type"
          name="vendorType"
          value={vendorData.vendorType}
          onChange={(value) => handleChange("vendorType", value)}
          options={[
            { label: "Individual", value: "INDIVIDUAL" },
            { label: "Proprietor", value: "PROPRIETOR" },
            { label: "Partnership", value: "PARTNERSHIP" },
            { label: "Company", value: "COMPANY" },
          ]}
        />

        <InputField
          label="GST No"
          name="gstNo"
          value={vendorData.gstNo}
          onChange={(e) => handleChange("gstNo", e.target.value)}
        />
      </div>

      {/* Row 3 */}
      <div className="form-row-4">
        <InputField
          label="CIN No"
          name="cinNo"
          value={vendorData.cinNo}
          onChange={(e) => handleChange("cinNo", e.target.value)}
        />

        <InputField
          label="PAN No"
          name="panNo"
          value={vendorData.panNo}
          onChange={(e) => handleChange("panNo", e.target.value)}
        />

        <InputField
          label="TAN No"
          name="tanNo"
          value={vendorData.tanNo}
          onChange={(e) => handleChange("tanNo", e.target.value)}
        />

        <InputField
          label="Aadhaar No"
          name="aadhaarNo"
          value={vendorData.aadhaarNo}
          onChange={(e) => handleChange("aadhaarNo", e.target.value)}
          validationType="NUMBER_ONLY"
        />
      </div>
    </div>
  );
};

export default VendorPersonalInfo;
