function Home() {
  return (
    <section>
      <div className="flex flex-col justify-start min-h-0 py-2 gap-4 pl-8 md:pl-20">
        <h1 className="text-4xl font-bold mt-3 mr-20">Bem-vindo à Fake Store</h1>
        <p className="text-lg max-w-2xl">
          Esta é uma aplicação de exemplo que consome a API Fake Store para exibir uma lista de produtos. Navegue pelos produtos, veja detalhes e aproveite a experiência de compra!
        </p>
      </div>
    </section>
  );
}

export default Home;
