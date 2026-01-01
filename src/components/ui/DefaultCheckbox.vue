<script setup lang="ts">
import type { CheckboxConfig } from '@/types';

const props = defineProps<CheckboxConfig>()
const model = defineModel()

</script>
<template>
  <label :for="id">{{ label }}</label>
  <input :id="id" v-model="model" type="checkbox" v-bind="attributes">
</template>
<style scoped lang="scss"></style>