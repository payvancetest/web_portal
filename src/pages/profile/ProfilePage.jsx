import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import CAPersonalInfo from "./ca/CAPersonalInfo";
import VendorPersonalInfo from "./vendor/VendorPersonalInfo";
import BankDetails from "./common/BankDetails";
import AddressDetails from "./common/AddressDetails";
import SuperAdminLayout from "../../layouts/SuperAdminLayout";
import Button from "../../components/common/button/Button";
import { profileServices } from "../../services/apiService";

const ProfilePage = () => {
  const roleId = useSelector((state) => state.auth.roleId);
  const userId = useSelector((state) => state.auth.userId);
  const [caData, setCaData] = useState({});
  const [vendorData, setVendorData] = useState({});
  const [bankData, setBankData] = useState({});
  const [addressData, setAddressData] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();

    let payload = {
      userId,
      status: "ACTIVE",
      address: {
        houseBuildingNo: addressData.houseNo || "",
        houseBuildingName: addressData.buildingName || "",
        roadAreaPlace: addressData.area || "",
        landmark: addressData.landmark || "",
        village: addressData.village || "",
        taluka: addressData.taluka || "",
        city: addressData.city || "",
        district: addressData.district || "",
        state: addressData.state || "",
        pincode: addressData.pincode || "",
        postOffice: addressData.postOffice || "",
        country: addressData.country || "",
      },
      bank: {
        bankName: bankData.bankName || "",
        branchName: bankData.branchName || "",
        accountNumber: bankData.accountNumber || "",
        ifscCode: bankData.ifscCode || "",
      },
    };

    // ✅ Vendor (Role ID: 4)
    if (roleId === 4) {
      payload = {
        ...payload,
        name: vendorData.businessName || "",
        email: vendorData.email || "",
        phone: vendorData.mobile || "",
        vendorType: vendorData.vendorType || "",
        experienceYears: vendorData.yearsOfExperience || "",
        gstNo: vendorData.gstNo || "",
        cinNo: vendorData.cinNo || "",
        panNo: vendorData.panNo || "",
        tanNo: vendorData.tanNo || "",
        aadharNo: vendorData.aadhaarNo || "",
      };
    }

    // ✅ CA (Role ID: 5)
    if (roleId === 5) {
      payload = {
        ...payload,
        name: caData.name || "",
        email: caData.email || "",
        phone: caData.phone || "",
        caRegNo: caData.caRegNo || "",
        enrollmentYear: caData.enrollmentYear || "",
        icaiMemberStatus: caData.icaiMemberStatus || "",
        practiceType: caData.practiceType || "",
        firmName: caData.firmName || "",
        icaiMemberNo: caData.icaiMemberNo || "",
        aadharNo: caData.aadharNo || "",
      };
    }

    try {
      await profileServices.createOrUpdateProfile(payload, roleId);
      toast.success("Profile data submitted successfully");
    } catch (error) {
      toast.error("Failed to submit profile data");
    }
  };

  return (
    <SuperAdminLayout>
      <form className="form-page" onSubmit={handleSubmit}>
        <h2 className="form-heading">
          {roleId === 5
            ? "CA Profile Details"
            : roleId === 4
            ? "Vendor Profile Details"
            : "Profile Details"}
        </h2>
        <div className="form-card">
          {/* CA PROFILE */}
          {roleId === 5 && <CAPersonalInfo caData={caData} setCaData={setCaData} />}

          {/* VENDOR PROFILE */}
          {roleId === 4 && (
            <VendorPersonalInfo vendorData={vendorData} setVendorData={setVendorData} />
          )}

          {/* COMMON SECTIONS */}
          <BankDetails bankData={bankData} setBankData={setBankData} />
          <AddressDetails addressData={addressData} setAddressData={setAddressData} />

          {/* SUBMIT */}
          <div className="profile-footer">
            <Button type="submit" text="Submit" />
          </div>
        </div>
      </form>
    </SuperAdminLayout>
  );
};

export default ProfilePage;