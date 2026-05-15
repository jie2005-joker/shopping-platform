<template>
  <div class="skeleton" :class="[type, `w-${width}`, `h-${height}`]">
    <div class="skeleton-content" v-if="type === 'image'">
      <div class="skeleton-image"></div>
    </div>
    <div class="skeleton-content" v-else-if="type === 'text'">
      <div class="skeleton-line" v-for="i in rows" :key="i" :style="{ width: getLineWidth(i) }"></div>
    </div>
    <div class="skeleton-content" v-else-if="type === 'card'">
      <div class="skeleton-image"></div>
      <div class="skeleton-text">
        <div class="skeleton-line w-80"></div>
        <div class="skeleton-line w-60"></div>
        <div class="skeleton-line w-40"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  type: {
    type: String,
    default: 'text', // text, image, card
    validator: (value) => ['text', 'image', 'card'].includes(value)
  },
  width: {
    type: String,
    default: '100' // 百分比
  },
  height: {
    type: String,
    default: 'auto'
  },
  rows: {
    type: Number,
    default: 3
  }
})

const getLineWidth = (index) => {
  if (index === props.rows) {
    return '60%'
  }
  return '100%'
}
</script>

<style scoped lang="scss">
.skeleton {
  display: inline-block;
  position: relative;
  overflow: hidden;
  background: #f5f5f5;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 200%;
    height: 100%;
    background: linear-gradient(
      90deg,
      #f5f5f5 0%,
      #e8e8e8 50%,
      #f5f5f5 100%
    );
    animation: shimmer 1.5s infinite;
  }
}

.skeleton-content {
  padding: 10px;
}

.skeleton-image {
  width: 100%;
  height: 200px;
  background: #e8e8e8;
  border-radius: 4px;
}

.skeleton-text {
  margin-top: 10px;
}

.skeleton-line {
  height: 12px;
  background: #e8e8e8;
  border-radius: 2px;
  margin-bottom: 8px;
  
  &.w-80 { width: 80%; }
  &.w-60 { width: 60%; }
  &.w-40 { width: 40%; }
}

.w-100 { width: 100%; }
.w-80 { width: 80%; }
.w-60 { width: 60%; }

.h-auto { height: auto; }

@keyframes shimmer {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0);
  }
}
</style>
