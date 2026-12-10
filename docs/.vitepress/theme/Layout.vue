<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import ApiHover from "../components/api-hover/ApiHover.vue";
import HomeWorkbench from "./HomeWorkbench.vue";
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-title-after>
      <span class="nav-triad" aria-hidden="true">
        <span class="cb-pip impulse"></span>
        <span class="cb-pip chain"></span>
        <span class="cb-pip repeat"></span>
      </span>
    </template>
    <template #home-hero-before>
      <HomeWorkbench />
    </template>
  </DefaultTheme.Layout>
  <ApiHover />
</template>
