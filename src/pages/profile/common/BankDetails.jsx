import { useState } from "react";
import InputField from "../../../components/common/inputfield/InputField";

const BankDetails = () => {
  const [bankData, setBankData] = useState({
    bankName: "",
    branchName: "",
    accountNumber: "",
    ifscCode: "",
  });

  const handleChange = (name, value) => {
    setBankData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="profile-section">
      <div className="profile-section-title">Bank Details</div>

      <div className="form-row-4">
        <InputField
          label="Bank Name"
          name="bankName"
          value={bankData.bankName}
          onChange={(e) => handleChange("bankName", e.target.value)}
          validationType="ALPHABETS_AND_SPACE"
          max={50}
          required
        />

        <InputField
          label="Branch Name"
          name="branchName"
          value={bankData.branchName}
          onChange={(e) => handleChange("branchName", e.target.value)}
          validationType="ALPHABETS_AND_SPACE"
          max={50}
          required
        />

        <InputField
          label="Account Number"
          name="accountNumber"
          value={bankData.accountNumber}
          onChange={(e) => handleChange("accountNumber", e.target.value)}
          validationType="ACCOUNT_NUMBER"
          max={20}
          required
        />

        <InputField
          label="IFSC Code"
          name="ifscCode"
          value={bankData.ifscCode}
          onChange={(e) => handleChange("ifscCode", e.target.value)}
          validationType="IFSC_CODE"
          max={11}
          required
        />
      </div>
    </div>
  );
};

export default BankDetails;
