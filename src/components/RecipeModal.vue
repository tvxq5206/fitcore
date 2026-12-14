<template>
<div class="fixed z-50 inset-0 bg-white/30 backdrop-blur-sm" @click.self="closeRecipeFilter">
    <div class="recipe-modal-container bg-white mt-10 max-w-md m-auto border border-gray-200 rounded-2xl p-9 shadow-2xl">
    <div class="recipe-modal-title text-3xl mb-7">篩選食譜</div>
    <div class="recipe-modal-group mb-6">
      <div class="recipe-modal-label text-xs font-bold text-gray-400 mb-3">目標</div>
      <div class="recipe-modal-chips flex flex-wrap gap-2 text-sm">
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('recipeCategory', '減脂')">減脂</button>
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('recipeCategory', '增肌')">增肌</button>
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('recipeCategory', '維持')">維持</button>
      </div>
    </div>
    <div class="recipe-modal-group mb-6">
      <div class="recipe-modal-label text-xs font-bold text-gray-400 mb-3">餐別</div>
      <div class="recipe-modal-chips flex flex-wrap gap-2 text-sm">
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('mealType', '早餐')">早餐</button>
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('mealType', '午餐')">午餐</button>
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('mealType', '晚餐')">晚餐</button>
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('mealType', '訓練前')">訓練前</button>
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('mealType', '訓練後')">訓練後</button>
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('mealType', '點心')">點心</button>
      </div>
    </div>
    <div class="recipe-modal-group mb-0">
      <div class="recipe-modal-label text-xs font-bold text-gray-400 mb-3">卡路里範圍</div>
      <div class="recipe-modal-chips flex flex-wrap gap-2 text-sm">
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('calories', '300以下')">300以下</button>
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('calories', '300-500')">300-500</button>
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('calories', '500-700')">500-700</button>
        <button class="border border-gray-200 rounded-[40px] py-1.5 px-3.5 cursor-pointer hover:bg-black hover:text-white" @click="selectRecipeChip('calories', '700以上')">700以上</button>
      </div>
    </div>
  </div>   
</div>
</template>

<script setup lang="ts">
import { type RecipeFilterGroup } from '@/services/RecipeServices'

//defineEmits
const emit = defineEmits<{
  closeModal:[]
  select: [group: RecipeFilterGroup, value: string]
}>();

function closeRecipeFilter(){
  emit('closeModal')
}

function selectRecipeChip(group: RecipeFilterGroup, value: string){
  console.log('點到:', group, value);
  
  emit('select', group, value)
}

</script>
