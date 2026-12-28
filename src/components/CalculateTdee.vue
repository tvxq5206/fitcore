<template>
<div class="min-h-screen grid grid-cols-2 gap-20 place-content-between items-center justify-center px-25 py-12">
    <div class="grid grid-flow-col grid-rows-3 items-center">
        <div class="section-header">
            <span class="section-tag text-[#9fbf1a] font-bold border-b-2 border-[#c8f135] tracking-widest pb-1 mb-4">TDEE 計算器</span>
            <h2 class="section-title text-6xl font-bold leading-none mt-4">了解你的<br>每日熱量需求</h2>
            <p class="section-intro text-base text-[#5c5b56] mt-4 max-w-480px">輸入你的基本資料與活動量，精準計算每日消耗熱量，制定個人化飲食策略。</p>
        </div>
        <div class="flex flex-col items-start mt-8 p-8 bg-black rounded-xl border border-blue-100 text-center">
            <div class="text-sm text-[#ffffff80] font-medium">每日總消耗熱量（TDEE）</div>
            <div class="text-7xl font-black text-[#c8f135]">{{ result?.tdee ?? '—' }}</div>
            <div class="text-[#ffffff80] text-base font-normal">大卡/天 {{ result?.activityLabel ?? '—' }}</div>
        </div>
        <div class="tdee-goals-grid grid grid-cols-2 gap-4">
            <div :class="{ 'ring-2 ring-[#e03e3e] rounded-xl' : result?.goal === 'cut' }" class="tdee-goals-card">
                <div class="bg-[#f2f2f0] rounded-xl border border-[#e0dfd8] p-5">
                <p class="text-sm text-[#9a9991] font-medium">減脂目標</p>
                <h2 class="text-3xl font-black text-[#e03e3e]">{{ result?.cut ?? '—' }}</h2>
                <span class="text-[#5c5b56] font-normal">−500 kcal / 天</span>
                </div>
            </div>    
            <div :class="{ 'ring-2 ring-[#3B6D11] rounded-xl' : result?.goal === 'bulk' }" class="tdee-goals-card">
                <div class="bg-[#f2f2f0] rounded-xl border border-[#e0dfd8] p-5">
                <p class="text-sm text-[#9a9991] font-medium">增肌目標</p>
                <h2 class="text-3xl font-black text-[#3B6D11]">{{ result?.bulk ?? '—' }}</h2>
                <span class="text-[#5c5b56] font-normal">＋250 kcal / 天</span>
                </div>
            </div>
            <div :class="{ 'ring-2 ring-black rounded-xl' : result?.goal === 'maintain' }" class="tdee-goals-card">
                <div class="bg-[#f2f2f0] rounded-xl border border-[#e0dfd8] p-5">
                <p class="text-sm text-[#9a9991] font-medium">基礎代謝率 BMR</p>
                <h2 class="text-3xl font-black">{{ result?.bmr ?? '—' }}</h2>
                <span class="text-[#5c5b56] font-normal">靜息狀態消耗</span>
                </div>
            </div>
            <div class="tdee-goals-card">
                <div class="bg-[#f2f2f0] rounded-xl border border-[#e0dfd8] p-5">
                <p class="text-sm text-[#9a9991] font-medium">活動消耗</p>
                <h2 class="text-3xl font-black">{{ result?.activity ?? '—' }}</h2>
                <span class="text-[#5c5b56] font-normal">運動 + 日常活動</span>
                </div>
            </div>
            </div>
    </div>
    <form @submit.prevent="calculateTdee">
          <div class="bg-gray-100 w-full rounded-2xl shadow-xl p-8 mb-5">
        <h1 class="text-2xl font-bold text-gray-800 mb-6">計算你的TDEE</h1>
         <div class="info grid grid-flow-col grid-rows-2 gap-4">
            <div>
                <label class="text-sm font-semibold text-gray-600 mb-2">性別</label>
                 <select v-model="gender" name="" id="" class="w-full bg-white py-3 px-4 border border-gray-300 rounded-lg">
                    <option value="female">女性</option>
                    <option value="male">男性</option>
                 </select>
            </div>
            <div>
                <label class="text-sm font-semibold text-gray-600 mb-2">年齡</label>
                <input type="number" min="10" max="100" placeholder="請輸入年齡" v-model.number="age" @blur="ageTouched = true" class="w-full bg-white py-3 px-4 border border-gray-300 rounded-lg">
                <p v-if="ageTouched && !age" class="text-red-500 text-xs mt-1 italic">*請輸入年齡</p>
                <p v-if="ageRangeErr" class="text-red-500 text-xs mt-1 italic">*年齡超出範圍</p>
            </div>
            <div>
                <label class="text-sm font-semibold text-gray-600 mb-2">身高（CM）</label>
                <input type="number" placeholder="請輸入身高（公分）" v-model.number="height" @blur="heightTouched = true" class="w-full bg-white py-3 px-4 border border-gray-300 rounded-lg">
                <p v-if="heightTouched && !height" class="text-red-500 text-xs mt-1 italic">*請輸入身高（公分）</p>
                <p v-if="heightRangeErr" class="text-red-500 text-xs mt-1 italic">*身高超出範圍</p>
            </div>
            <div>
                <label class="text-sm font-semibold text-gray-600 mb-2">體重（KG）</label>
                <input type="number" placeholder="請輸入體重（公斤）" v-model.number="weight" @blur="weightTouched = true" class="w-full bg-white py-3 px-4 border border-gray-300 rounded-lg">
                <p v-if="weightTouched && !weight" class="text-red-500 text-xs mt-1 italic">*請輸入體重（公斤）</p>
                <p v-if="weightRangeErr" class="text-red-500 text-xs mt-1 italic">*體重超出範圍</p>
            </div>
         </div>
         <div class="mb-5">
            <label class="text-sm font-semibold text-gray-600 mb-2">活動程度</label>
            <select v-model="selectedActivity" class="w-full rounded-lg outline-solid bg-white outline-indigo-200 py-3 px-4">
                <option v-for="option in activityOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
            </select>
         </div>
         <div class="mb-5">
            <label class="text-sm font-semibold text-gray-600 mb-2">目標</label>
            <select v-model="goal" name="" id="" class="w-full rounded-lg outline-solid bg-white outline-indigo-200 py-3 px-4">
                <option value="bulk">增肌</option>
                <option value="maintain">維持體重</option>
                <option value="cut">減脂</option>
            </select>
         </div>
         <div class="grid grid-flow-col gap-4">
            <button type="submit" class="w-full bg-black text-[#c8f135] rounded-lg p-3.5 cursor-pointer">立即計算</button>
            <button type="button" class="w-full bg-gray-100 border text-black rounded-lg p-3.5 cursor-pointer" @click="removeAll">清除</button>
         </div>
    </div>  
    </form>
</div>
<!--下次第一件事：目標 select 接 v-model-->
</template>

<script setup lang="ts">
import { ref } from 'vue';

const gender = ref('female');
const age = ref<number | null>(null);;
const height = ref<number | null>(null);;
const weight = ref<number | null>(null);;
const selectedActivity = ref(1.2);
const ageTouched = ref(false);
const weightTouched = ref(false);
const heightTouched = ref(false);
const ageRangeErr = ref(false);
const weightRangeErr = ref(false);
const heightRangeErr = ref(false);
const result = ref<{ bmr: number, tdee: number, cut: number, bulk: number, activity: number, activityLabel: string, goal: 'cut' | 'maintain' | 'bulk' } | null>(null)
const goal = ref<'cut' | 'maintain' | 'bulk'>('maintain')

const activityOptions = [
    { label: '身體活動趨於靜態（幾乎不運動）',shortVer: '零活動量', value: 1.2 },
    { label: '身體活動程度較低（每周運動 1 - 3 天）', shortVer: '低度活動量', value: 1.375 },
    { label: '身體活動程度正常（每周運動 3 - 5 天）', shortVer: '正常活動量', value: 1.55 },
    { label: '身體活動程度較高（每周運動 6 - 7 天）', shortVer: '高度活動量', value: 1.72 },
    { label: '身體活動程度激烈（長時間運動或體力勞動工作）', shortVer: '高強度活動量', value: 1.9 },
];

//計算函式
function calculateTdee() {
// 1. 檢查：有沒填的 → 打開三個 touched、return
if(age.value === null || height.value === null || weight.value === null){
    ageTouched.value = true
    heightTouched.value = true
    weightTouched.value = true
    return
}
// 年齡、身高和體重的檢查關卡
ageRangeErr.value = age.value < 1 || age.value > 100
heightRangeErr.value = height.value < 50 || height.value > 200
weightRangeErr.value = weight.value < 40 || weight.value > 500
if(ageRangeErr.value || heightRangeErr.value || weightRangeErr.value){
    return
}

// 2. 計算 bmr、tdee
//bmr計算
const baseBmr = Math.round(10 * weight.value + 6.25 * height.value - 5 * age.value)
const bmr = gender.value === 'male' ? baseBmr + 5 : baseBmr - 161
const tdee = Math.round(bmr * selectedActivity.value)
const cut = tdee - 500
const bulk = tdee + 250
const activity = tdee - bmr
const activityLabel = activityOptions.find((activity) => activity.value === selectedActivity.value)?.shortVer ?? '—'

// 3. 把結果存進 result
result.value = { 
    bmr: bmr, 
    tdee: tdee,
    cut: cut,
    bulk: bulk,
    activity: activity,
    activityLabel: activityLabel,
    goal: goal.value
 }
}

//清除全部紀錄
const removeAll = () => {
    age.value = null;
    weight.value = null;
    height.value = null;
    selectedActivity.value = 1.2;
    gender.value = 'female';
    ageTouched.value = false;
    heightTouched.value = false;
    weightTouched.value = false;
    result.value = null
};

</script>