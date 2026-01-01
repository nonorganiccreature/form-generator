export type FormVModelBindDefaultValuesType<T extends { [v: string]: FieldConfig }> = {
  [P in keyof T]: T[P]["initialValue"];
};

export interface FieldConfig {
  type: "input" | "checkbox" | "select" | "textarea";
  id: string;
  label: string;
  attributes: { [name: string]: string };
  initialValue: unknown;
}

export interface OptionDefault {
  id: string | number;
  value: string | number;
}

export interface SelectConfig extends FieldConfig {
  data: Array<OptionDefault>;
  initialValue: OptionDefault["id"];
}

export interface CheckboxConfig extends FieldConfig {
  initialValue: boolean;
}

export interface TextInputConfig extends FieldConfig {
  initialValue: string | number;
}

export interface TextAreaConfig extends TextInputConfig {
  initialValue: string | number;
}
