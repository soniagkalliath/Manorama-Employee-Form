import {
  useFormContext,
  useFieldArray
} from "react-hook-form";

import FormInput from "../../../components/forms/FormInput";

function EducationSection() {

  const { control } = useFormContext();

  const {
    fields,
    append,
    remove
  } = useFieldArray({
    control,
    name: "education"
  });

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm">

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-lg font-bold">
          4. Education
        </h2>

        <button
          type="button"
          onClick={() =>
            append({
              degree: "",
              university: "",
              passingYear: ""
            })
          }
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Education
        </button>

      </div>

      {fields.map((field, index) => (

        <div
          key={field.id}
          className="border rounded-lg p-4 mb-4"
        >

          <div className="flex justify-between mb-3">

            <h3 className="font-medium">
              Education {index + 1}
            </h3>

            <button
              type="button"
              onClick={() => remove(index)}
              className="text-red-600 text-sm"
            >
              Remove
            </button>

          </div>

          <div className="grid md:grid-cols-3 gap-4">

            <FormInput
              name={`education.${index}.degree`}
              label="Degree"
              placeholder="B.Tech, MCA, MBA"
              rules={{
                required: "Degree is required"
              }}
            />

            <FormInput
              name={`education.${index}.university`}
              label="University"
              placeholder="University name"
              rules={{
                required: "University is required"
              }}
            />

            <FormInput
              name={`education.${index}.passingYear`}
              label="Passing Year"
              placeholder="2024"
              type="number"
              rules={{
                required: "Passing year is required"
              }}
            />

          </div>

        </div>

      ))}

    </section>
  );
}

export default EducationSection;