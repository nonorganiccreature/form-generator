import type { FormWithTextArea } from "@/types";

export const withTextAreaConfig: FormWithTextArea = {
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
  textArea: {
    id: "textArea3",
    attributes: {
      rows: "30",
      cols: "30",
    },
    initialValue: "TestValue3",
    label: "TestInput3",
    type: "textarea",
  },
};
