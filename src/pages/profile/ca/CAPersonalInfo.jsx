import { useState } from "react";
import InputField from "../../../components/common/inputfield/InputField";
import OptionInputBox from "../../../components/common/optioninputbox/OptionInputBox";

const CAPersonalInfo = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    caRegNo: "",
    password: "",
    confirmPassword: "",
    yearsOfEnrollment: "",
    membershipStatus: "",
    practiceType: "",
    firmName: "",
    certificateNo: "",
    aadhaar: "",
  });

  const handleChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="profile-section">
      <div className="profile-section-title">Personal Information</div>

      {/* ROW 1 */}
      <div className="form-row-4">
        <InputField
          label="Full Name"
          name="fullName"
          value={formData.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          validationType="NAME"
          max={50}
          required
        />

        <InputField
          label="Mobile Number"
          name="mobile"
          value={formData.mobile}
          onChange={(e) => handleChange("mobile", e.target.value)}
          validationType="MOBILE"
          max={10}
          required
        />

        <InputField
          label="Email ID"
          name="email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          validationType="EMAIL"
          max={100}
          required
        />

        <InputField
          label="CA Registration Number"
          name="caRegNo"
          value={formData.caRegNo}
          onChange={(e) => handleChange("caRegNo", e.target.value)}
          max={30}
          required
        />
      </div>

      {/* ROW 2 */}
      <div className="form-row-4">
        <InputField
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={(e) => handleChange("password", e.target.value)}
          required
        />

        <InputField
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={(e) => handleChange("confirmPassword", e.target.value)}
          required
        />

        <InputField
          label="Years of Enrollment"
          name="yearsOfEnrollment"
          value={formData.yearsOfEnrollment}
          onChange={(e) =>
            handleChange("yearsOfEnrollment", e.target.value)
          }
          validationType="NUMBER_ONLY"
          max={2}
          required
        />

        <OptionInputBox
          label="ICAI Membership Status"
          name="membershipStatus"
          value={formData.membershipStatus}
          onChange={(value) =>
            handleChange("membershipStatus", value)
          }
          options={[
            { label: "Active", value: "ACTIVE" },
            { label: "Inactive", value: "INACTIVE" },
          ]}
          required
        />
      </div>

      {/* ROW 3 */}
      <div className="form-row-4">
        <OptionInputBox
          label="Type of Practice"
          name="practiceType"
          value={formData.practiceType}
          onChange={(value) =>
            handleChange("practiceType", value)
          }
          options={[
            { label: "Individual", value: "INDIVIDUAL" },
            { label: "Firm", value: "FIRM" },
          ]}
          required
        />

        <InputField
          label="Firm Name (if applicable)"
          name="firmName"
          value={formData.firmName}
          onChange={(e) => handleChange("firmName", e.target.value)}
          max={100}
        />

        <InputField
          label="CA Certificate / ICAI Membership Proof No"
          name="certificateNo"
          value={formData.certificateNo}
          onChange={(e) =>
            handleChange("certificateNo", e.target.value)
          }
          max={50}
          required
        />

        <InputField
          label="Aadhaar Number (or other ID proof)"
          name="aadhaar"
          value={formData.aadhaar}
          onChange={(e) => handleChange("aadhaar", e.target.value)}
          validationType="NUMBER_ONLY"
          max={12}
          required
        />
      </div>
    </div>
  );
};

export default CAPersonalInfo;
