import "./App.css";
import Header from "../components/Header.jsx";
import Main from "../components/main.jsx";
import Footer from "../components/footer.jsx";
import React from "react";

function App() {
  return (
    <>
      <header>
        <Header />
      </header>
      <main>
        <Main />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default App;
