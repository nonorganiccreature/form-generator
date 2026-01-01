<script setup lang="ts">
import FormGenerator from "@/components/FormGenerator.vue";
import { useTestWithInputsStore } from "@/store";

const store = useTestWithInputsStore();
</script>
<template>
  <h2>Форма с инпутами в конфигурации и стандартным чекбоском</h2>
  <FormGenerator
    :field-config="store.fieldsConfig"
    v-model="store.formValues"
  >
  </FormGenerator>
</template>
