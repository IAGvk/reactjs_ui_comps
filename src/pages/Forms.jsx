import React, { useState } from "react";
import Card from "@/components/Card";
import Checkbox from "@/components/Checkbox";
import TextInput from "@/components/TextInput";
import RadioBtn from "@/components/RadioBtn";
import MultistepForm from "@/components/MultistepForm";
import Switch from "@/components/Switch";

function Forms() {
  const [fruit, setFruit] = useState("apple");
  const handleChange = (name, value) => {
    setFruit(value);
  };
  return (
    <div className="space-y-5">
      <Card
        title="Business Details"
        headerClass="text-lg font-semibold text-secondary bg-primary"
        wrapperClass=" bg-gray-100"
      >
        <div className="grid grid-cols-2 gap-3">
          <TextInput label="Persona" placeholder="Please enter persona" />
          <TextInput
            label="Business Vertical"
            name="businessVertical"
            placeholder="Please enter business vertical"
          />
          <TextInput
            wrapperClass="col-span-2"
            label="Winning Aspiration"
            name="winningAspiration"
            placeholder="Please enter winning aspiration"
          />
        </div>
      </Card>
      <Card
        title="Form Elements"
        headerClass="text-base font-semibold text-dark border-b border-dark"
        wrapperClass="rounded-sm"
      >
        <div className="grid grid-cols-2 gap-3 p-3">
          <div>
            <h4 className="font-semibold ">Checkboxes</h4>
            <div>
              <Checkbox label="Apple" id="apple" name="fruits" value="apple" />
              <Checkbox label="Mango" id="mango" name="fruits" value="mango" />
              <Checkbox
                label="Banana"
                id="banana"
                name="fruits"
                value="banana"
              />
            </div>
          </div>
          <div>
            <h4 className="font-semibold ">Radio Selection</h4>
            <div>
              <div>
                <RadioBtn
                  name="fruit"
                  value="apple"
                  onChange={handleChange}
                  checked={fruit === "apple"}
                  label="Apple"
                />
              </div>

              <div>
                <RadioBtn
                  name="fruit"
                  value="banana"
                  onChange={handleChange}
                  checked={fruit === "banana"}
                  label="Banana"
                />
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold ">Switch</h4>
            <div className="ml-4 mt-2 space-y-8">
              <div className="flex items-center gap-10">
                <Switch />
                <Switch
                  styles={{
                    root: { width: 30, height: 18 },
                    thumb: { width: 25, height: 25 },
                  }}
                />
              </div>
              <div className="flex items-center gap-10">
                <Switch disabled />
                <Switch disabled checked />
              </div>
            </div>
          </div>
        </div>
      </Card>
      <Card
        wrapperClass="shadow-md"
        bodyClass="p-7"
        title="Multi Step Form"
        headerClass="text-base font-semibold text-dark border-b border-dark"
      >
        <MultistepForm />
      </Card>
    </div>
  );
}

export default Forms;
