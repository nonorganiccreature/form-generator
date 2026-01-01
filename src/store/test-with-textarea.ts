import type { FormVModelBindDefaultValuesType, FormWithTextArea } from "@/types";

import { defineStore } from "pinia";
import { ref } from "vue";
import { withTextAreaConfig } from "@/assets/config";

export const useTestWithTextAreaStore = defineStore("TestWithTextAreaStore", () => {
  const fieldsConfig = ref<FormWithTextArea>(withTextAreaConfig);

  const formValues = ref<FormVModelBindDefaultValuesType<typeof fieldsConfig.value>>({
    textInput1: "TestValue1",
    textInput2: "TestValue2",
    textArea: "TestValue3",
  });

  const saveToServer = async () => {
    await new Promise<void>((resolve) => {
      setTimeout(() => {
        console.log('Saved to server')
        resolve()
      }, 2000)
    })
  }

  const clear = () => {
    formValues.value.textArea = ''
    formValues.value.textInput1 = ''
    formValues.value.textInput2 = ''
  }

  return {
    fieldsConfig,
    formValues,
    saveToServer,
    clear
  };
});
