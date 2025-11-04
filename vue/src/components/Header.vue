<template>
  <header class="header">
    <img src="../assets/stmik.png" alt="Logo STMIK" class="logo" />
    <h1>STMIK Lombok</h1>
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/tentang">Tentang</router-link> |
      <router-link to="/kontak">Kontak</router-link>
    </nav>
  </header>
</template>

<style scoped>
.header {
  background-color: #333;
  color: white;
  text-align: center;
  padding: 20px;
}
.logo {
  width: 80px;
}
nav a {
  color: white;
  text-decoration: none;
  margin: 0 10px;
}
nav a:hover {
  text-decoration: underline;
}
</style>

