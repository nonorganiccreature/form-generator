<script setup lang="ts">
import type { CheckboxConfig, SelectConfig, TextAreaConfig, TextInputConfig } from '@/types';

import DefaultButton from './ui/DefaultButton.vue';
import DefaultInput from './ui/DefaultInput.vue';
import DefaultSelect from './ui/DefaultSelect.vue';
import DefaultCheckbox from './ui/DefaultCheckbox.vue';
import DefaultTextArea from './ui/DefaultTextArea.vue';

interface ComponentProps {
  fieldConfig: {
    [id: string]: SelectConfig | TextInputConfig | CheckboxConfig | TextAreaConfig
  }
}

interface ComponentEmits {
  reset: []
  submit: []
}

const props = defineProps<ComponentProps>()
const emit = defineEmits<ComponentEmits>()

const model = defineModel<{ [P in keyof typeof props.fieldConfig]: typeof props.fieldConfig[string]['initialValue'] }>()

const reset = () => emit('reset')
const submit = () => emit('submit')
</script>
<template>
  <form
    class="form-generator"
    @submit.prevent="submit"
    @reset.prevent="reset"
  >
    <div
      class="form-row"
      v-for="[id, config] in Object.entries(props.fieldConfig)"
      :key="id"
    >
      <slot
        :name="id"
        v-bind="config"
      >
        <template v-if="config.type === 'input'">
          <default-input
            v-model="model[id]"
            v-bind="(config as TextInputConfig)"
          />
        </template>

        <template v-if="config.type === 'select'">
          <default-select
            v-model="model[id]"
            v-bind="(config as SelectConfig)"
          />
        </template>

        <template v-if="config.type === 'checkbox'">
          <default-checkbox
            v-model="model[id]"
            v-bind="(config as CheckboxConfig)"
          />
        </template>

        <template v-if="config.type === 'textarea'">
          <default-text-area
            v-model="(model[id] as TextAreaConfig['initialValue'])"
            v-bind="(config as TextAreaConfig)"
          />
        </template>
      </slot>
    </div>

    <div class="form-controls">
      <default-button type="submit">Сохранить</default-button>
      <default-button type="reset">Отмена</default-button>
    </div>
  </form>
</template>
<style lang="scss">
.form-generator {
  display: flex;
  flex-flow: column nowrap;
  gap: 15px;
  width: 300px;

  &>.form-row {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    gap: 20px;
  }

  &>.form-controls {
    display: flex;
    flex-flow: row nowrap;
    gap: 10px;
  }
}
</style>