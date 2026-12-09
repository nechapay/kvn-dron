<script setup>
let props = defineProps(['label'])
const emit = defineEmits(['clicked'])
function shieldClick() {
  emit('clicked', props.label)
}
</script>
<template>
  <a class="btn" @click="shieldClick"
    ><img class="btn-img" src="/img/shield.png" />
    <p class="btn-label">{{ props.label }}</p>
  </a>
</template>
<style scoped>
.btn {
  cursor: pointer;
  text-decoration: none;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
}
.btn-img {
  max-height: 210px;
}

.btn-label {
  position: absolute;
  transform: translateY(-50%);
  font-size: 12px;
  line-break: anywhere;
  font-weight: bold;
  color: red;
  text-transform: uppercase;
  text-shadow: 1px 1px 4px rgb(100, 94, 95);
}

.btn:hover .btn-label {
  color: rgb(0, 255, 157);
}
</style>
