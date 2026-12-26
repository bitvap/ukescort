<script setup lang="ts">
defineProps<{ error: { statusCode: number; statusMessage?: string } }>()
</script>
<template>
  <div style="min-height:100vh;display:grid;place-items:center;text-align:center;padding:20px">
    <div><h1 class="gold" style="font-size:5rem">{{ error.statusCode }}</h1><p class="muted">{{ error.statusMessage || 'Something went wrong' }}</p>
    <button class="btn btn-gold" style="margin-top:20px" @click="clearError({ redirect: '/' })">Back home</button></div>
  </div>
</template>
