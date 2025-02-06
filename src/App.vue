<!-- <template>
  <div class="container">
    <h1>这里是根组件（App）</h1>
  </div>
</template>

<script lang="ts" setup name="App">
</script>

<style scoped lang="scss">
.container {
  width: 600px;
  height: 400px;
  background: black;
  h1 {
    color: white;
  }
}
</style> -->
<template>
  <div class="container">
    <h1>这里是根组件（App）</h1>
  </div>
</template>

<script lang="ts" setup name="App">
for (let i = 0; i < 10; i++)
{
  console.log(i);
}
</script>

<style scoped lang="scss">
.container {
  width: 600px;
  height: 400px;
  background: black;
  h1 {
    color: white;
  }
}
</style>
