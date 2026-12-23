<template>
  <div class="shield-container">
    <ShieldButton @clicked="isOpen = true" :label="item.name" />
    <Modal v-model="isOpen">
      <div class="dialog">
        <TheoryView :data="item" />
        <button @click="isOpen = false">Закрыть</button>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import Modal from './Modal.vue'
import ShieldButton from './shieldButton.vue'
import TheoryView from './theoryView.vue'
import { ref } from 'vue'
const props = defineProps({ item: Object })
const isOpen = ref(false)
</script>

<style scoped>
.shield-container {
  width: 100%;
}
</style>
