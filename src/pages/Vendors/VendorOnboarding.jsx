import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import clsx from "clsx";
import { Check } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { vendorSchema } from "./onboarding/vendorSchema";
import { Button, Card, PageHeader } from "../../components/ui";

import VendorInfoStep from "./onboarding/VendorInfoStep";
import OrganizationStep from "./onboarding/OrganizationStep";
import AdminStep from "./onboarding/AdminStep";
import ReviewStep from "./onboarding/ReviewStep";

import styles from "./onboarding/VendorOnboarding.module.css";

const STEPS = ["Vendor Information", "Organization", "Admin", "Review"];

const STEP_FIELDS = [
  [
    "vendor.vendorName",
    "vendor.vendorCode",
    "vendor.businessType",
    "vendor.country",
    "vendor.timezone",
    "vendor.currency",
  ],

  [
    "organization.organizationName",
    "organization.organizationCode",
    "organization.gstNumber",
    "organization.panNumber",
    "organization.email",
    "organization.phone",
    "organization.addressLine1",
    "organization.city",
    "organization.state",
    "organization.postalCode",
  ],

  [
    "admin.firstName",
    "admin.lastName",
    "admin.email",
    "admin.phone",
    "admin.employeeId",
    "admin.designation",
  ],

  [],
];

function VendorOnboarding() {
  const [currentStep, setCurrentStep] = useState(0);

  const methods = useForm({
     resolver: zodResolver(vendorSchema),

    defaultValues: {
      vendor: {
        vendorName: "",
        vendorCode: "",
        businessType: "",
        country: "",
        timezone: "",
        currency: "",
      },

      organization: {
        organizationName: "",
        organizationCode: "",
        gstNumber: "",
        panNumber: "",
        email: "",
        phone: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        postalCode: "",
        website: "",
      },

      admin: {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        employeeId: "",
        designation: "",
      },
    },

    mode: "onTouched",
  });

  const {
  handleSubmit,
  formState: { isSubmitting },
} = methods;

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <VendorInfoStep
          />
        );
      case 1:
        return (
          <OrganizationStep
          />
        );
      case 2:
        return (
          <AdminStep />
        );
      case 3:
        return <ReviewStep />;
      default:
        return null;
    }
  };

  // const handleNext = () => {
  //   if (currentStep < STEPS.length - 1) {
  //     setCurrentStep((prev) => prev + 1);
  //   }
  // };

  const handleNext = async () => {
    const valid = await methods.trigger(STEP_FIELDS[currentStep]);

    if (!valid) return;

    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const onSubmit = (data)=>{
    console.log("Form data: ", data);
  }

  return (
    <FormProvider {...methods}>
      <>
        <PageHeader
          title="Vendor Onboarding"
          description="Create a new vendor account."
        />

        <Card className={styles.container}>
          <div className={styles.stepper}>
            {STEPS.map((step, index) => (
              <div
                key={step}
                className={clsx(styles.step, {
                  [styles.active]: index === currentStep,
                  [styles.completed]: index < currentStep,
                })}
              >
                <div className={styles.circle}>
                  {index < currentStep ? (
                    <Check size={18} strokeWidth={3} />
                  ) : (
                    index + 1
                  )}
                </div>

                <span className={styles.label}>{step}</span>
              </div>
            ))}
          </div>

          <div className={styles.content}>{renderStep()}</div>

          <div className={styles.footer}>
            <Button
              variant="secondary"
              disabled={currentStep === 0}
              onClick={handleBack}
            >
              Back
            </Button>

            {currentStep === STEPS.length - 1 ? (
              <Button onClick={handleSubmit(onSubmit)} isLoading={isSubmitting}>
                Create Vendor
              </Button>
            ) : (
              <Button onClick={handleNext}>Next</Button>
            )}
          </div>
        </Card>
      </>
    </FormProvider>
  );
}

export default VendorOnboarding;
