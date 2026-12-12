import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-[1200px] flex-col gap-10 px-16 py-12">
      <Header />
      {/* The blanket builder goes here in later stories. */}
      <main className="flex-1" />
      <Footer />
    </div>
  );
}

export default App;
