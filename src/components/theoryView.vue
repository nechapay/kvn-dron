<template>
  <div class="theory-container">
    {{ data.theory[idx].text }}
  </div>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps(['data'])
const idx = ref(0)
</script>

<style scoped>
.theory-container {
  height: 80vh;
  width: 80vw;
}
</style>
