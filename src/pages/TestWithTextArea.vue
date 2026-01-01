<script setup lang="ts">
import FormGenerator from "@/components/FormGenerator.vue";
import { useTestWithTextAreaStore } from "@/store";

const store = useTestWithTextAreaStore();

const onFormSubmit = () => {
  store.saveToServer()
}

const onFormReset = () => {
  store.clear()
}
</script>
<template>
  <h2>Форма с textarea в конфигурации и событиями сохранения и отмены при нажатии на кнопки, атрибутами у textarea в конфигурации</h2>
  <FormGenerator
    :field-config="store.fieldsConfig"
    v-model="store.formValues"

    @submit="onFormSubmit"
    @reset="onFormReset"
  />
</template>
