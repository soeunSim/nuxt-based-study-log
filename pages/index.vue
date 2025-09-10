<template>
    <main class="page-main">

    </main>
</template>

<script setup lang="ts">
const { data, refresh } = await useAsyncData("mainSliderData", () => $fetch("/api/slider"));

function refreshEvent(): void {
    refresh();
}
</script>

<style lang="scss">

</style>
