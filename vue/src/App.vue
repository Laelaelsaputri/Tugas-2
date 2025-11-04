<template>
  <div id="app">
    <header>
      <img src="./assets/stmik.png" alt="Logo STMIK Lombok" />
      <h1>STMIK Lombok</h1>
      <nav>
        <router-link to="/">Home</router-link> |
        <router-link to="/tentang">Tentang</router-link> |
        <router-link to="/kontak">Kontak</router-link>
      </nav>
    </header>

    <main>
      <router-view />
    </main>

    <footer>
      © 2025 STMIK Lombok
    </footer>
  </div>
</template>

<script>
export default {
  name: "App",
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #app {
  height: 100%;
  width: 100%;
  font-family: Arial, sans-serif;
  background-color: #fff;
  color: #333;
  display: flex;
  flex-direction: column;
}

/* ===== HEADER ===== */
header {
  background-color: #d6a970;
  color: #fff;
  text-align: center;
  padding: 0;
  width: 100vw; 
  margin-left: calc(-50vw + 50%);
}

header img {
  width: 100px;
}

header h1 {
  margin: 10px 0;
  font-size: 2rem;
}

nav {
  margin-top: 10px;
  font-size: 1.1rem;
}

nav a {
  color: white;
  text-decoration: none;
  margin: 0;
}

nav a:hover {
  text-decoration: underline;
}

/* ===== MAIN ===== */
main {
  flex: 1;
  text-align: center;
  padding: 0;
  font-size: 1.1rem;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
}

/* ===== FOOTER ===== */
footer {
  background-color: #d6a970;
  color: white;
  text-align: center;
  padding: 0;
  font-size: 1rem;
  width: 100vw; /* full viewport width */
  margin-left: calc(-50vw + 50%); /* biar nempel full */
}

/* ===== RESPONSIF ===== */
@media (max-width: 768px) {
  header img {
    width: 80px;
  }

  header h1 {
    font-size: 1.6rem;
  }

  nav {
    font-size: 1rem;
  }

  main {
    padding: 0;
    font-size: 1rem;
  }

  footer {
    font-size: 0.9rem;
  }
}

</style>
