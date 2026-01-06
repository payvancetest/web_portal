import { useSelector } from "react-redux";
import CAPersonalInfo from "./ca/CAPersonalInfo";
import BankDetails from "./common/BankDetails";
import AddressDetails from "./common/AddressDetails";
import VendorPersonalInfo from "./vendor/VendorPersonalInfo";
import SuperAdminLayout from "../../layouts/SuperAdminLayout";
import PageContainer from "../../components/common/pagecontainer/PageContainer";

const ProfilePage = () => {
  // Example: roleId from redux auth state
  const roleId = useSelector((state) => state.auth.roleId);

  return (
    <PageContainer>
      <SuperAdminLayout>
    <div className="profile-page">
      {/* CA PROFILE */}
      {roleId === 5 && (
        <>
       
          <CAPersonalInfo />
          <BankDetails />
          <AddressDetails />
        </>
      )}

      {/* VENDOR PROFILE */}
      {roleId === 4 && (
        <>
          <VendorPersonalInfo />
          <BankDetails />
          <AddressDetails />
        </>
      )}
    </div>
    </SuperAdminLayout>
    </PageContainer>
  );
};

export default ProfilePage;
