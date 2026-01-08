import { useSelector } from "react-redux";
import CAPersonalInfo from "./ca/CAPersonalInfo";
import VendorPersonalInfo from "./vendor/VendorPersonalInfo";
import BankDetails from "./common/BankDetails";
import AddressDetails from "./common/AddressDetails";
import SuperAdminLayout from "../../layouts/SuperAdminLayout";
import Button from "../../components/common/button/Button";

const ProfilePage = () => {
  const roleId = useSelector((state) => state.auth.roleId);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submit profile form");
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
          {roleId === 5 && <CAPersonalInfo />}

          {/* VENDOR PROFILE */}
          {roleId === 4 && <VendorPersonalInfo />}

          {/* COMMON SECTIONS */}
          <BankDetails />
          <AddressDetails />

          {/* SUBMIT */}
          <div className="profile-footer">
            <Button text="Submit" type="submit" />
          </div>

        </div>
      </form>
    </SuperAdminLayout>
  );
};

export default ProfilePage;
