import type { FormWithInputs } from "@/types";

export const withInputsConfig: FormWithInputs = {
  textInput1: {
    id: "inputField1",
    attributes: {},
    initialValue: "TestValue1",
    label: "TestInput1",
    type: "input",
  },
  textInput2: {
    id: "inputField2",
    attributes: {},
    initialValue: "TestValue2",
    label: "TestInput2",
    type: "input",
  },
  textInput3: {
    id: "inputField3",
    attributes: {},
    initialValue: "TestValue3",
    label: "TestInput3",
    type: "input",
  },
  checkbox1: {
    id: "checkboxField1",
    attributes: {},
    initialValue: false,
    label: "CheckboxInput1",
    type: "checkbox",
  },
};
