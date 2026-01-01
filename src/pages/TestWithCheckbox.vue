<script setup lang="ts">
import FormGenerator from "@/components/FormGenerator.vue";
import CustomCheckbox from "@/components/ui/CustomCheckbox.vue";
import { useTestWithCheckboxStore } from "@/store";
import type { CheckboxConfig } from "@/types";

const store = useTestWithCheckboxStore();
</script>
<template>
  <h2>Форма с чекбоксом в конфиурации и с кастомизацией</h2>
  <FormGenerator
    :field-config="store.fieldsConfig"
    v-model="store.formValues"
  >
    <template #checkboxInput="props">
      <CustomCheckbox
        v-bind="(props as CheckboxConfig)"
        v-model="store.formValues.checkboxInput"
      />
    </template>
  </FormGenerator>
</template>
