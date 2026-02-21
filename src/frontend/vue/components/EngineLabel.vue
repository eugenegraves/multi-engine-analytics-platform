<script setup lang="ts">
defineOptions({ name: 'EngineLabel' });
</script>

<template>
	<span class="engine-label vue">Vue 3</span>
</template>

<style scoped>
.engine-label {
	align-items: center;
	border-radius: 0.5rem;
	display: inline-flex;
	font-size: 0.8rem;
	font-weight: 600;
	gap: 0.5rem;
	letter-spacing: 0.05em;
	padding: 0.35rem 0.75rem;
}

.engine-label.vue {
	background-color: rgba(66, 184, 131, 0.15);
	color: #42b883;
}
</style>
