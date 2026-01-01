<script setup lang="ts">
import type { TextInputConfig } from '@/types';

const props = defineProps<TextInputConfig>()
const model = defineModel()
</script>
<template>
  <label :for="id">{{ label }}</label>
  <input :id="id" v-model="model" type="text" v-bind="attributes">
</template>
<style scoped lang="scss"></style>