<script setup lang="ts">
import type { CheckboxConfig } from '@/types';

const props = defineProps<CheckboxConfig>()
const model = defineModel()

</script>
<template>
  <label
    class="checkbox-label"
    :for="id"
  >{{ label }}</label>
  <input
    class="checkbox-input"
    :id="id"
    v-model="model"
    type="checkbox"
    v-bind="attributes"
  >
</template>
<style scoped lang="scss">
.checkbox-input {
  appearance: none;
  width: 30px;
  height: 30px;
  background-color: #fff;
  border: 1px solid rgb(53, 219, 224);

  &:checked {
    background-color: #0f0;
  }
}
</style>