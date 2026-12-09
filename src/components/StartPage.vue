<script setup>
import { ref, computed, onMounted } from 'vue'
import ShieldButton from './shieldButton.vue'
import Modal from './Modal.vue'

let slideToggle = ref(false)

const isOpen = ref(false)

function clickedHandle(val) {
  console.log(val)
  if (val === 'Теория') slideToggle.value = true
  else isOpen.value = true
}
</script>
<template>
  <div class="title-screen fill">
    <div class="slide">
      <Transition name="fade" mode="out-in">
        <div class="slide-grid" v-if="!slideToggle">
          <div class="shield-container">
            <ShieldButton @clicked="clickedHandle" label="Теория" />
          </div>
          <div class="shield-container"><ShieldButton @clicked="clickedHandle" label="Задания" /></div>
        </div>
        <div class="slide-grid" v-else>
          <div class="shield-container"><ShieldButton @clicked="clickedHandle" label="История" /></div>
          <div class="shield-container"><ShieldButton @clicked="clickedHandle" label="Ключевые особенности" /></div>
          <div class="shield-container"><ShieldButton @clicked="clickedHandle" label="Характеристики" /></div>
          <div class="shield-container"><ShieldButton @clicked="clickedHandle" label="Боевое применение" /></div>
          <div class="shield-container"><ShieldButton @clicked="clickedHandle" label="Аналоги" /></div>
          <div class="shield-container"><ShieldButton @clicked="clickedHandle" label="Конструкция" /></div>
          <div class="shield-container"><ShieldButton @clicked="clickedHandle" label="Разновидности" /></div>
          <div class="shield-container"><ShieldButton @clicked="clickedHandle" label="Принцип работы" /></div>
          <div class="shield-container"><ShieldButton @clicked="clickedHandle" label="Боевая часть" /></div>
          <button class="return my-button" @click="slideToggle = false">Назад</button>
        </div>
      </Transition>
    </div>
    <Modal v-model="isOpen">
      <div class="dialog">
        <h2>Заголовок</h2>
        <p>Какой-то текст</p>
        <button @click="isOpen = false">Закрыть</button>
      </div>
    </Modal>
  </div>
</template>

<style scoped>
.title-screen {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background-image: linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.3));
  background-repeat: no-repeat;
  background-size: cover;
}

.slide {
  width: 90%;
  height: 85%;
  background-color: aquamarine;
  box-shadow: 4px 4px 8px rgb(51, 50, 50);
  border-radius: 4px;

  background-image: url('/img/dron.jpg');
  background-repeat: no-repeat;
  background-size: cover;
}

.slide-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr 1fr;
  width: 100%;
  height: 100%;
}

.bounce-enter-active {
  animation: bounce-in 0.5s;
}
.bounce-leave-active {
  animation: bounce-in 0.5s reverse;
}
@keyframes bounce-in {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.25);
  }
  100% {
    transform: scale(1);
  }
}

.shield-container {
  width: 100%;
}

.slide-grid .shield-container:nth-child(1) {
  grid-row: 1;
  grid-column: 1;
}
.slide-grid .shield-container:nth-child(2) {
  grid-row: 1;
  grid-column: 5;
}
.slide-grid .shield-container:nth-child(3) {
  grid-row: 2;
  grid-column: 1;
}
.slide-grid .shield-container:nth-child(4) {
  grid-row: 3;
  grid-column: 1;
}
.slide-grid .shield-container:nth-child(5) {
  grid-row: 3;
  grid-column: 2;
}
.slide-grid .shield-container:nth-child(6) {
  grid-row: 3;
  grid-column: 3;
}
.slide-grid .shield-container:nth-child(7) {
  grid-row: 3;
  grid-column: 4;
}
.slide-grid .shield-container:nth-child(8) {
  grid-row: 3;
  grid-column: 5;
}
.slide-grid .shield-container:nth-child(9) {
  grid-row: 2;
  grid-column: 5;
}

.return {
  position: fixed;
  bottom: 0;
  left: 50%;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translate(-50%, -50%);
}

.dialog {
  width: 1200px;
  height: 600px;
}
</style>
