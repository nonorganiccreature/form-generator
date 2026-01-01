import type {
  SelectConfig,
  TextInputConfig,
  CheckboxConfig,
  TextAreaConfig,
} from "./form-generator";

export type FormConfig = {
  [id: string]: SelectConfig | TextInputConfig | CheckboxConfig | TextAreaConfig;
};

export type FormWithInputs = {
  textInput1: TextInputConfig;
  textInput2: TextInputConfig;
  textInput3: TextInputConfig;
  checkbox1: CheckboxConfig;
};

export type FormWithTextArea = {
  textInput1: TextInputConfig;
  textInput2: TextInputConfig;
  textArea: TextAreaConfig;
};

export type FormWithCheckboxAndSelect = {
  textInput: TextInputConfig;
  selectInput: SelectConfig;
  checkboxInput: CheckboxConfig;
};
