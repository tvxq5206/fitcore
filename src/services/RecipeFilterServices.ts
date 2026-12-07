export interface RecipeFilterGroup {
    key: 'goal' | 'meal' | 'calories'
    label: string
    options: string[]
    single?: boolean //true = 單選
}

export const recipeFilterGroup: RecipeFilterGroup[] = [
    { key: 'goal', label: '目標', options: ['減脂', '增肌', '維持'], single: true },
    { key: 'meal', label: '餐別', options: ['早餐', '午餐', '晚餐', '訓練前', '訓練後', '點心'], single: true },
    { key: 'calories', label: '卡路里範圍', options: ['300以下', '300-500', '500-700', '700以上'], single: true }
]