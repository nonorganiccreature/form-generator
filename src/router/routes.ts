import TestWithCheckbox from "@/pages/TestWithCheckbox.vue";
import TestWithInputs from "@/pages/TestWithInputs.vue";
import TestWithTextArea from "@/pages/TestWithTextArea.vue";

export const routes = [
  { path: "/checkbox", component: TestWithCheckbox },
  { path: "/textarea", component: TestWithTextArea },
  { path: "/inputs", component: TestWithInputs },
];
