<template>
<div class="recipe-container py-12 px-25">
    <div class="recipe-header mb-14">
        <span class="section-tag text-[#9fbf1a] font-bold border-b-2 border-[#c8f135] tracking-widest pb-1 mb-4">健身食譜</span>
        <h2 class="section-title text-6xl font-bold leading-none mt-4">吃得對，<br>練出成果</h2>
        <p class="section-intro text-base text-[#5c5b56] mt-4 max-w-480px">每道食譜都附有完整巨量營養素分析，依照減脂、增肌、維持目標分類。</p>
    </div>
    <div class="flex justify-end mb-8">
        <button @click="openRecipeFilter" class="py-2.5 px-5 border border-gray-200 rounded-lg cursor-pointer font-medium">篩選條件</button>
    </div>
    <!--食譜卡片元件-->
    <RecipeCard :recipes="recipeFilter"/>
</div>
<RecipeModal v-if="isRecipeFilterOpen" @closeModal="isRecipeFilterOpen = false" @select="handleSelectedRecipe"/>
</template>

<script setup lang="ts">
//打開recipe篩選modal
//宣告ref
import { ref, computed } from 'vue';
import RecipeModal from './RecipeModal.vue';
import { recipeBtns, RecipeFilterGroup, recipes } from '@/services/RecipeServices';
import RecipeCard from '@/components/RecipeCard.vue';
const getRecipeBtns = recipeBtns;

const isRecipeFilterOpen = ref(false);
function openRecipeFilter(){
   isRecipeFilterOpen.value = true;   
}

//單選過濾食譜
const selectedRecipe = ref({
   recipeCategory: '',
   mealType: '',
   calories: ''   
})

//處理Recipe Modal傳進來的資料
function handleSelectedRecipe(group: RecipeFilterGroup, value: string){
    selectedRecipe.value[group] = value
}

//篩選食譜
const recipeFilter = computed(() => 
 recipes.filter((recipe) => 
 (selectedRecipe.value.recipeCategory === '' || recipe.category === selectedRecipe.value.recipeCategory) &&
 (selectedRecipe.value.mealType === '' || recipe.meal === selectedRecipe.value.mealType) &&
 (selectedRecipe.value.calories === '' || matchCal(recipe.cal, selectedRecipe.value.calories))
))
//cal篩選似乎要不一樣，明天從篩選跟recipe card(props父傳子)開始寫

//卡路里篩選關卡
function matchCal(calories: number, range: string) {
   if(range === '300以下') return calories < 300
   if(range === '300-500') return calories >= 300 && calories < 500
   if(range === '500-700') return calories >= 500 && calories < 700
   if(range === '700以上') return calories >= 700
   return false
}

</script>