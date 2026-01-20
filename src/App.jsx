
export default function App() {
  return (
    <>
      <header className="bg-black text-amber-50 px-42 py-7 flex justify-between items-center">
        <a className="text-3xl font-semibold tracking-wider" href="/">bikcraft</a>
        <nav>
          <ul className="flex gap-8">
            <li><a className="capitalize text-[1.1rem] hover:text-yellow-200 tracking-wide" href="/products">products</a></li>
            <li><a className="capitalize text-[1.1rem] hover:text-yellow-200 tracking-wide" href="/about">about</a></li>
            <li><a className="capitalize text-[1.1rem] hover:text-yellow-200 tracking-wide" href="/contact">contact</a></li>
          </ul>
        </nav>
      </header>
    </>
  );
}
