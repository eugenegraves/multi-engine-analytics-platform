<script lang="ts">
	type SvelteDashboardProps = {
		cssPath: string;
		wsUrl: string;
	};

	import DashboardApp from '../components/DashboardApp.svelte';

	let { wsUrl, cssPath }: SvelteDashboardProps = $props();
</script>

<svelte:head>
	<meta charset="utf-8" />
	<title>Analytics - Svelte</title>
	<meta name="description" content="Svelte 5 Real-Time Analytics Dashboard" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<link rel="icon" href="/assets/ico/favicon.ico" />
	<link
		href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300..800&display=swap"
		rel="stylesheet"
	/>
	<link rel="stylesheet" href={cssPath} type="text/css" />
</svelte:head>

<DashboardApp {wsUrl} />
