import type { FormWithCheckboxAndSelect } from "@/types";

export const withCheckboxConfig: FormWithCheckboxAndSelect = {
  textInput: {
    id: "inputField1",
    attributes: {},
    initialValue: "TestValue1",
    label: "TestInput1",
    type: "input",
  },
  selectInput: {
    id: "selectField4",
    attributes: {},
    initialValue: "value1",
    label: "SelectInput4",
    type: "select",
    data: [
      { id: "value1", value: "Value 1" },
      { id: "value2", value: "Value 2" },
      { id: "value3", value: "Value 3" },
    ],
  },
  checkboxInput: {
    id: "checkboxField5",
    attributes: {},
    initialValue: false,
    label: "CheckboxInput5",
    type: "checkbox",
  },
};


