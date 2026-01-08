import React, { useState, useEffect } from "react";
import "./AddonPlans.css";

// Layout & UI
import SuperAdminLayout from "../../../layouts/SuperAdminLayout";
import PageHeader from "../../../components/common/pageheader/PageHeader";
import PopUp from "../../../components/common/popups/PopUp";
import InputField from "../../../components/common/inputfield/InputField";
import OptionInputBox from "../../../components/common/optioninputbox/OptionInputBox";
import SubscriptionCard from "../../../components/common/subscriptioncard/SubscriptionCard";
import PageContainer from "../../../components/common/pagecontainer/PageContainer";
import Footer from "../../../components/common/footer/Footer";

// Add-on services
import { addonServices } from "../../../services/apiService";

const AddonPlan = () => {
  const [isCreatePopupOpen, setIsCreatePopupOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingAddons, setLoadingAddons] = useState(false);
  const [addons, setAddons] = useState([]);

  // Add-on form data (matches backend)
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    unit: "",
    unit_price: "",
    currency: "INR",
    status: "active",
  });

  useEffect(() => {
    fetchAddons();
  }, []);

  // ===============================
  // Handlers
  // ===============================

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle create add-on
  const handleCreateAddon = () => {
    setIsCreatePopupOpen(true);
  };

  // Handle close create popup
  const handleCloseCreatePopup = () => {
    setIsCreatePopupOpen(false);
  };

  // Handle edit add-on
  const handleEditAddon = (addon) => {
  };

  // ===============================
  // Fetch Add-ons
  // ===============================
  const fetchAddons = async () => {
    setLoadingAddons(true);
    try {
      // Fetch add-ons from API
      const response = await addonServices.getAllAddons();

      // Map API response to UI format
      const mappedAddons = response.data.map((addon) => ({
        id: addon.id,
        name: addon.name,
        subtitle: addon.code,
        status: addon.status?.toUpperCase(),
        price: addon.unit_price,
        period: `per ${addon.unit}`,
        stats: {
          code: addon.code,
          subscribers: "-",
          revenue: "-",
        },
        features: [
          `Unit: ${addon.unit}`,
          `Currency: ${addon.currency}`,
        ],
      }));

      setAddons(mappedAddons);
    
    } finally {
      setLoadingAddons(false);
    }
  };

  // ===============================
  // Create Add-on
  // ===============================
  // Handle create add-on submit
const handleSubmitCreateAddon = async () => {
  setIsSubmitting(true);

  // Payload for create add-on
  const payload = {
    code: formData.code,
    name: formData.name,
    currency: formData.currency,
    unit: formData.unit,
    unit_price: Number(formData.unit_price),
    status: formData.status,
  };

  try {
    // Create add-on in API
    const response = await addonServices.createAddon(payload);
    // create add-on popup
      setIsCreatePopupOpen(false);
      setFormData({
        code: "",
        name: "",
        unit: "",
        unit_price: "",
        currency: "INR",
        status: "active",
      });

      await fetchAddons();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // page container component
    <PageContainer>
      {/* // super admin layout component */}
      <SuperAdminLayout>
        {/* // subscription container div start */}
        <div className="subscription-container">
          {/* Page Header Component */}
          <PageHeader 
            title="Add-ons"
            subtitle="Manage usage-based add-ons"
            button={<button className="create-plan-btn" onClick={handleCreateAddon}>Create Add-on</button>}
          />

          {/* subscription plans grid div start */}
          <div className="plans-grid">
              {loadingAddons ? (
                <p>Loading add-ons...</p>
              ) : addons.length === 0 ? (
                <p>No add-ons found</p>
              ) : (
              addons.map((addon) => (
                <SubscriptionCard
                  key={addon.id}
                  plan={addon}
                  onEdit={handleEditAddon}
                />
              ))
            )}
            
          </div>
          {/* subscription plans grid div end */}
        </div>
        {/* subscription create popup div end */}

        <Footer />

      {/* popup div start */}
        <PopUp
          isOpen={isCreatePopupOpen}
          onClose={handleCloseCreatePopup}
          title="Create New Add-on"
          // added subtitle to popup
          subtitle="Configure add-on settings and offers"
          size="large"
        >
          {/* create plan form div start */}
          <div className="create-plan-form">
            <div className="form-row">
              {/* add-on code input field */}
              <InputField
                label="Add-on Code"
                name="code"
                value={formData.code}
                onChange={handleInputChange}
                validationType="EVERYTHING"
                required
                classN="large"
                placeholder="WHATSAPP_MSG"
              />
              {/* add-on name input field */}
              <InputField
                label="Add-on Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                validationType="EVERYTHING"
                required
                classN="large"
                placeholder="Whatsapp Messaging"
              />
            </div>

            <div className="form-row">
              {/* add-on unit input field */}
              <InputField
                label="Unit"
                name="unit"
                value={formData.unit}
                onChange={handleInputChange}
                validationType="EVERYTHING"
                required
                classN="large"
                placeholder="msg"
              />
              {/* add-on unit price input field */}
              <InputField
                label="Unit Price (INR)"
                name="unit_price"
                value={formData.unit_price}
                onChange={handleInputChange}
                validationType="AMOUNT"
                required
                classN="large"
                placeholder="0.50"
              />
            </div>

            <div className="form-row">
              {/* add-on status input field */}
              <OptionInputBox
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                options={[
                  { code: 'active', value: 'Active' },
                  { code: 'inactive', value: 'Inactive' }
                ]}
                required
                classN="large"
              />
            </div>

            {/* form actions div start */}
            <div className="form-actions">
              {/* button to create add-on */}
              <button
                className="btn-full btn-primary"
                onClick={handleSubmitCreateAddon}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating...' : 'Create Add-on'}
              </button>
            </div>
          </div>
        </PopUp>
        {/* popup div end */}
      </SuperAdminLayout>
    </PageContainer>
  );
};

export default AddonPlan;
