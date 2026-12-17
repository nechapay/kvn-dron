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
    { id: 1, name: 'История', theory: [] },
    { id: 2, name: 'Ключевые особенности', theory: [] },
    { id: 3, name: 'Характеристики', theory: [] },
    { id: 4, name: 'Боевое применение', theory: [] },
    { id: 5, name: 'Аналоги', theory: [] },
    { id: 6, name: 'Конструкция', theory: [] },
    { id: 7, name: 'Разновидности', theory: [] },
    { id: 8, name: 'Принцип работы', theory: [] },
    { id: 9, name: 'Боевая часть', theory: [] }
  ])

  return { data, theoryCategories }
})
