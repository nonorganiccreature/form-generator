import type { FormVModelBindDefaultValuesType, FormWithInputs } from "@/types";

import { defineStore } from "pinia";
import { ref } from "vue";
import { withInputsConfig } from "@/assets/config/with-inputs";

export const useTestWithInputsStore = defineStore("TestWithInputsStore", () => {
  const fieldsConfig = ref<FormWithInputs>(withInputsConfig);

  const formValues = ref<FormVModelBindDefaultValuesType<typeof fieldsConfig.value>>({
    textInput1: "TestValue1",
    textInput2: "TestValue2",
    textInput3: "TestValue3",
    checkbox1: false
  });

  return {
    fieldsConfig,
    formValues,
  };
});
