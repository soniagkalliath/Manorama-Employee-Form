import FormInput from "../../../components/forms/FormInput";

function AddressSection() {

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm">

      <h2 className="text-lg font-bold mb-4">
        2. Address Details
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <FormInput
          name="address.house"
          label="House / Building"
          placeholder="House name"
          rules={{
            required: "House name is required"
          }}
        />

        <FormInput
          name="address.street"
          label="Street"
          placeholder="Street name"
          rules={{
            required: "Street is required"
          }}
        />

        <FormInput
          name="address.city"
          label="City"
          placeholder="Enter city"
          rules={{
            required: "City is required"
          }}
        />

        <FormInput
          name="address.state"
          label="State"
          placeholder="Enter state"
          rules={{
            required: "State is required"
          }}
        />

        <FormInput
          name="address.pinCode"
          label="PIN Code"
          placeholder="Enter PIN code"
          rules={{
            required: "PIN code is required",
            pattern: {
              value: /^[0-9]{6}$/,
              message: "Enter a valid 6-digit PIN code"
            }
          }}
        />

      </div>

    </section>
  );
}

export default AddressSection;