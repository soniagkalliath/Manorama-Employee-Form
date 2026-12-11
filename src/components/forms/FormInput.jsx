import { useFormContext } from "react-hook-form";
import FormError from "./FormError";

function FormInput({
  name,
  label,
  placeholder,
  type = "text",
  rules = {},
  ...props
}) {
  const {
    register,
    formState: { errors }
  } = useFormContext();

  const error = name
    .split(".")
    .reduce((obj, key) => obj?.[key], errors);

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        {...register(name, rules)}
        {...props}
        className="w-full border border-gray-300 rounded-lg p-2.5
        focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <FormError message={error?.message} />
    </div>
  );
}

export default FormInput;