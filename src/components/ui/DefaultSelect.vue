<script setup lang="ts">
import type { SelectConfig } from '@/types';

const props = defineProps<SelectConfig>()
const model = defineModel()
</script>
<template>
  <label :for="id">{{ label }}</label>
  <select :id="id" v-model="model" v-bind="attributes">
    <option :key="option.id" v-for="option in data" :value="option.id">{{
      option.value }}
    </option>
  </select>
</template>
<style scoped lang="scss"></style>