export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      {/* Nome da marca */}
      <h1 className="text-6xl font-black tracking-widest uppercase text-branco-cinza mb-2">
        BLACK FORGE
      </h1>

      {/* Linha decorativa dourada */}
      <div className="w-24 h-1 bg-dourado mb-8" />

      {/* Subtítulo */}
      <p className="text-xl text-aco uppercase tracking-wider mb-4">
        Calistenia &amp; Estilo Militar
      </p>
      <p className="text-lg text-branco-cinza max-w-md mb-12">
        Hoje treinas. Sem desculpas.
      </p>

      {/* Botão de ação principal */}
      <a
        href="#"
        className="bg-brasa text-branco-cinza font-bold uppercase tracking-widest px-10 py-4 text-lg hover:brightness-110 transition-all"
      >
        Começar
      </a>
    </main>
  );
}
