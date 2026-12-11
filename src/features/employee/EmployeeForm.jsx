import {
  useForm,
  FormProvider
} from "react-hook-form";

import { useState } from "react";

import PersonalDetails from "./sections/PersonalDetails";
import AddressSection from "./sections/AddressSection";
import SkillsSection from "./sections/SkillsSection";
import EducationSection from "./sections/EducationSection";
import ExperienceSection from "./sections/ExperienceSection";

function EmployeeForm() {

  const [submittedData, setSubmittedData] = useState(null);

  // Create one form instance
  const methods = useForm({
    defaultValues: {
      employeeName: "",
      email: "",
      phone: "",

      address: {
        house: "",
        street: "",
        city: "",
        state: "",
        pinCode: ""
      },

      skills: [
        {
          skillName: "",
          experience: ""
        }
      ],

      education: [
        {
          degree: "",
          university: "",
          passingYear: ""
        }
      ],

      experience: [
        {
          company: "",
          designation: "",
          years: ""
        }
      ]
    },

    mode: "onTouched"
  });

  const onSubmit = (data) => {

    console.log("Employee Data:", data);

    setSubmittedData(data);
  };

  return (
    <FormProvider {...methods}>

      <div className="max-w-5xl mx-auto py-10 px-4">

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-800">
            Employee Registration
          </h1>

          <p className="text-gray-500 mt-2">
            Enter employee information below.
          </p>

        </div>

        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="space-y-6"
          noValidate
        >

          <PersonalDetails />

          <AddressSection />

          <SkillsSection />

          <EducationSection />

          <ExperienceSection />

          <div className="flex gap-3">

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700
              text-white px-8 py-3 rounded-lg font-medium"
            >
              Submit Employee
            </button>

            <button
              type="button"
              onClick={() => {
                methods.reset();
                setSubmittedData(null);
              }}
              className="bg-gray-200 hover:bg-gray-300
              text-gray-800 px-8 py-3 rounded-lg"
            >
              Reset
            </button>

          </div>

        </form>

        {/* Submitted Data */}

        {submittedData && (

          <div className="mt-8 bg-white rounded-xl shadow-sm p-6">

            <h2 className="text-xl font-bold mb-4 text-green-700">
              Employee Registered Successfully!
            </h2>

            <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm">
              {JSON.stringify(submittedData, null, 2)}
            </pre>

          </div>

        )}

      </div>

    </FormProvider>
  );
}

export default EmployeeForm;