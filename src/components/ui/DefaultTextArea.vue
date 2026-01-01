<script setup lang="ts">
import type { TextAreaConfig } from '@/types';

const props = defineProps<TextAreaConfig>()
const model = defineModel<TextAreaConfig['initialValue']>()
</script>
<template>
  <label :for="id">{{ label }}</label>
  <textarea :id="id" v-model="model" v-bind="attributes" />
</template>
<style scoped lang="scss"></style>