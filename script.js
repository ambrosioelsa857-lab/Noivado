body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #fffaf6;
  color: #333;
  scroll-behavior: smooth;
}

/* MENU FIXO */
header {
  position: fixed;
  top: 0;
  width: 100%;
  background: white;
  display: flex;
  justify-content: space-between;
  padding: 10px 15px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  z-index: 1000;
}

header .logo {
  font-weight: bold;
  color: #b08968;
}

header nav a {
  margin: 0 6px;
  font-size: 12px;
  text-decoration: none;
  color: #333;
}

/* HERO */
.hero {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5ebe0;
  text-align: center;
}

.hero-card {
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.monograma {
  font-size: 60px;
  color: #b08968;
  font-weight: bold;
}

.sub {
  color: #777;
}

.btn {
  display: inline-block;
  padding: 10px 18px;
  margin-top: 10px;
  background: #b08968;
  color: white;
  border-radius: 8px;
  text-decoration: none;
}

/* SECÇÕES */
.section {
  padding: 80px 20px;
  max-width: 1000px;
  margin: auto;
}

.timeline div {
  padding: 10px;
  background: white;
  margin: 10px 0;
  border-radius: 10px;
}

/* BUFFET */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 15px;
}

.card {
  background: white;
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
}

small {
  color: #777;
}

/* FOOTER */
footer {
  text-align: center;
  padding: 20px;
  background: #f5ebe0;
}