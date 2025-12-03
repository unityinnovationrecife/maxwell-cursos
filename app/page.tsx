import Image from "next/image";
import Link from "next/link";
import FotoMax from "@/assets/imgs/maxwell.jpg";
import FotoMaxTeclado from "@/assets/imgs/max.png";

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full bg-[#0a0a0f] text-gray-200">

      {/* HEADER */}
      <header id="header" className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">

          {/* NAV */}
          <nav className="hidden md:flex gap-8 text-gray-300">
            <Link href="#aulas" className="hover:text-white transition">
              Aulas
            </Link>
            <Link href="#sobre" className="hover:text-white transition">
              Sobre
            </Link>
            <Link href="#planos" className="hover:text-white transition">
              Planos
            </Link>
          </nav>

          {/* LOGIN BUTTON */}
          <Link
            href="/login"
            className="bg-indigo-600/80 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl font-semibold shadow-lg transition"
          >
            Login
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="w-full bg-gradient-to-br from-indigo-900 to-purple-900 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Domine Método de <span className="text-yellow-300">Maxwell Silvestre</span>
            </h1>

            <p className="text-lg md:text-xl mb-6 opacity-90">
              Aprenda de forma simples, direta e motivadora — mesmo começando do zero.
              Evolua no seu ritmo com aulas práticas e exercícios que realmente funcionam.
            </p>

            <Link
              href="#planos"
              className="inline-block bg-yellow-400 text-black font-semibold px-6 py-3 rounded-xl shadow-lg hover:bg-yellow-300 transition"
            >
              Quero Começar Agora
            </Link>
          </div>

          <div className="flex justify-center">
            <Image
              src={FotoMax}
              width={500}
              height={500}
              alt="Aulas de piano e teclado"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>


      {/* VIDEO SECTION */}
      <section className="py-20 px-6 bg-[#11111a]" id="aulas">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Assista a Uma Prévia das Aulas</h2>

          <p className="text-lg text-gray-300">
            Veja trechos reais das aulas e sinta como seu aprendizado pode evoluir já nas primeiras semanas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

          <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/TvY3bKD0MhM?si=ZYja1l9dumF_aWTe"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/sLy9VLQFj7U?si=xmkJiRY5hGdw5PXK"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

        </div>
      </section>


      {/* SOBRE O PROFESSOR */}
      <section id="sobre" className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <Image
            src={FotoMaxTeclado}
            width={500}
            height={500}
            alt="Professor Maxwell Silvestre"
            className="rounded-2xl shadow-xl"
          />

          <div>
            <h2 className="text-4xl font-bold mb-4">Quem é Maxwell Silvestre?</h2>

            <p className="text-lg text-gray-300 mb-6">
              Vencedor do Festival Grave o Groove Yamaha, Maxwell Silvestre é referência no ensino de piano e teclado.
              Com mais de 10 anos de experiência, já transformou a jornada musical de centenas de alunos, do iniciante ao avançado.
            </p>

            <p className="text-lg text-gray-300">
              Seu método une prática, musicalidade e simplicidade — ideal para quem quer aprender rápido, com clareza e evolução real a cada semana.
            </p>
          </div>
        </div>
      </section>


      {/* PLANOS */}
      <section className="py-20 px-6 bg-[#0d0d14]" id="planos">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Planos de Aulas</h2>
          <p className="text-lg text-gray-300">
            Escolha o plano ideal para sua jornada musical.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {/* PLANO 1 */}
          <div className="bg-[#13131d] border border-indigo-600 rounded-2xl p-8 shadow-xl hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-4 text-indigo-400">Plano Mensal</h3>
            <p className="text-3xl font-bold mb-6">R$ 99,90</p>

            <ul className="text-gray-300 space-y-2 mb-6">
              <li>✔ Acesso completo a todas as aulas</li>
              <li>✔ Suporte direto no WhatsApp</li>
              <li>✔ PDFs de apoio atualizados</li>
              <li>✔ Ideal para quem quer experimentar</li>
            </ul>

            <Link
              href="#"
              className="block text-center bg-yellow-400 text-black font-semibold py-3 rounded-xl shadow-lg hover:bg-yellow-300 transition"
            >
              Assinar Mensal
            </Link>
          </div>

          {/* PLANO 2 */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 shadow-2xl scale-105">
            <h3 className="text-2xl font-bold mb-4 text-white">Plano Trimestral • Mais Vendido</h3>
            <p className="text-3xl font-bold mb-6 text-white">R$ 229,90</p>

            <ul className="text-gray-200 space-y-2 mb-6">
              <li>✔ Acesso total às aulas e módulos futuros</li>
              <li>✔ Suporte prioritário</li>
              <li>✔ Materiais extras exclusivos</li>
              <li>✔ Acesso ao grupo VIP de alunos</li>
              <li>✔ Melhor custo-benefício</li>
            </ul>

            <Link
              href="#"
              className="block text-center bg-yellow-300 text-black font-semibold py-3 rounded-xl shadow-lg hover:bg-yellow-200 transition"
            >
              Assinar Trimestral
            </Link>
          </div>

          {/* PLANO 3 */}
          <div className="bg-[#13131d] border border-purple-600 rounded-2xl p-8 shadow-xl hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-4 text-purple-400">Plano Anual</h3>
            <p className="text-3xl font-bold mb-6">R$ 549,90</p>

            <ul className="text-gray-300 space-y-2 mb-6">
              <li>✔ Acesso ilimitado por 12 meses</li>
              <li>✔ Suporte premium direto</li>
              <li>✔ Aulas bônus + conteúdos avançados</li>
              <li>✔ Certificado oficial de conclusão</li>
              <li>✔ Economia máxima</li>
            </ul>

            <Link
              href="#"
              className="block text-center bg-yellow-400 text-black font-semibold py-3 rounded-xl shadow-lg hover:bg-yellow-300 transition"
            >
              Assinar Anual
            </Link>
          </div>

        </div>
      </section>


      {/* CHAMADA FINAL */}
      <section className="py-20 px-6 bg-indigo-800 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">Pronto Para Começar Sua Evolução no Piano?</h2>

        <p className="text-lg mb-6 opacity-90">
          Entre hoje mesmo para a turma e descubra como aprender com leveza, clareza e resultado real.
        </p>

        <Link
          href="#planos"
          className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-xl shadow-lg hover:bg-yellow-300 transition"
        >
          Ver Planos e Garantir Minha Vaga
        </Link>
      </section>


      {/* BOTÃO SUBIR AO TOPO */}
      <Link
        href="#header"
        className="fixed bottom-6 right-6 z-50 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-xl transition transform hover:scale-110 px-6 py-4"
      >
        ↑
      </Link>

    </div>
  );
}
