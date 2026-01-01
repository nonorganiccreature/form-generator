import type { FormVModelBindDefaultValuesType, FormWithCheckboxAndSelect } from "@/types";

import { withCheckboxConfig } from "@/assets/config/with-checkbox";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useTestWithCheckboxStore = defineStore("TestWithCheckboxStore", () => {
  const fieldsConfig = ref<FormWithCheckboxAndSelect>(withCheckboxConfig);

  const formValues = ref<FormVModelBindDefaultValuesType<typeof fieldsConfig.value>>({
    textInput: "TestValue1",
    selectInput: "value1",
    checkboxInput: false,
  });

  return {
    fieldsConfig,
    formValues,
  };
});
