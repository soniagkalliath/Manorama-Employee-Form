import {
  useFormContext,
  useFieldArray
} from "react-hook-form";

import FormInput from "../../../components/forms/FormInput";

function SkillsSection() {

  const { control } = useFormContext();

  const {
    fields,
    append,
    remove
  } = useFieldArray({
    control,
    name: "skills"
  });

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm">

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-lg font-bold">
          3. Skills
        </h2>

        <button
          type="button"
          onClick={() =>
            append({
              skillName: "",
              experience: ""
            })
          }
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Skill
        </button>

      </div>

      {fields.map((field, index) => (

        <div
          key={field.id}
          className="border rounded-lg p-4 mb-4"
        >

          <div className="flex justify-between mb-3">

            <h3 className="font-medium">
              Skill {index + 1}
            </h3>

            <button
              type="button"
              onClick={() => remove(index)}
              className="text-red-600 text-sm"
            >
              Remove
            </button>

          </div>

          <div className="grid md:grid-cols-2 gap-4">

            <FormInput
              name={`skills.${index}.skillName`}
              label="Skill Name"
              placeholder="React, Java, Node.js"
              rules={{
                required: "Skill name is required"
              }}
            />

            <FormInput
              name={`skills.${index}.experience`}
              label="Experience (Years)"
              type="number"
              placeholder="Enter years"
              rules={{
                required: "Experience is required",
                min: {
                  value: 0,
                  message: "Experience cannot be negative"
                }
              }}
            />

          </div>

        </div>

      ))}

    </section>
  );
}

export default SkillsSection;