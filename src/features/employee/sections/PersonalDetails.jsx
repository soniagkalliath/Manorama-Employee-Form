import FormInput from "../../../components/forms/FormInput";

function PersonalDetails() {

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm">

      <h2 className="text-lg font-bold mb-4">
        1. Personal Details
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <FormInput
          name="employeeName"
          label="Employee Name"
          placeholder="Enter employee name"
          rules={{
            required: "Employee name is required"
          }}
        />

        <FormInput
          name="email"
          label="Email"
          placeholder="Enter email"
          type="email"
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email"
            }
          }}
        />

        <FormInput
          name="phone"
          label="Phone Number"
          placeholder="Enter phone number"
          rules={{
            required: "Phone number is required",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Enter a valid 10-digit phone number"
            }
          }}
        />

      </div>

    </section>
  );
}

export default PersonalDetails;