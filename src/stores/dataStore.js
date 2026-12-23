import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useDataStore = defineStore('useData', () => {
  const data = ref([
    {
      id: 1,
      name: 'Теория'
    },
    {
      id: 2,
      name: 'Задания'
    }
  ])

  const theoryCategories = ref([
    {
      id: 1,
      name: 'История',
      theory: [
        { img: '', text: '1_1' },
        { img: '', text: '1_2' }
      ]
    },
    {
      id: 2,
      name: 'Ключевые особенности',
      theory: [
        { img: '', text: '2_1' },
        { img: '', text: '2_2' }
      ]
    },
    {
      id: 3,
      name: 'Характеристики',
      theory: [
        { img: '', text: '3_1' },
        { img: '', text: '3_2' }
      ]
    },
    {
      id: 4,
      name: 'Боевое применение',
      theory: [
        { img: '', text: '4_1' },
        { img: '', text: '4_2' }
      ]
    },
    {
      id: 5,
      name: 'Аналоги',
      theory: [
        { img: '', text: '5_1' },
        { img: '', text: '5_2' }
      ]
    },
    {
      id: 6,
      name: 'Конструкция',
      theory: [
        { img: '', text: '6_1' },
        { img: '', text: '6_2' }
      ]
    },
    {
      id: 7,
      name: 'Разновидности',
      theory: [
        { img: '', text: '7_1' },
        { img: '', text: '7_2' }
      ]
    },
    {
      id: 8,
      name: 'Принцип работы',
      theory: [
        { img: '', text: '8_1' },
        { img: '', text: '8_2' }
      ]
    },
    {
      id: 9,
      name: 'Боевая часть',
      theory: [
        { img: '', text: '9_1' },
        { img: '', text: '9_2' }
      ]
    }
  ])

  return { data, theoryCategories }
})
