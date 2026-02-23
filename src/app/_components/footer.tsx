import royal from "../../../public/royal.png";
import golden from "../../../public/golden.png";
import primier from "../../../public/primier.png";
import natural from "../../../public/natural.png";
import whiskas from "../../../public/whiskas.png";
import Image from "next/image";
import { FacebookLogo, InstagramLogo, YoutubeLogo } from "@phosphor-icons/react/dist/ssr";
const brands = [
  { name: "Royal Canin", logo: royal },
  { name: "Golden", logo: golden },
  { name: "Primier", logo: primier },
  { name: "Formula Natural", logo: natural },
  { name: "Whiskas", logo: whiskas },
  { name: "Golden", logo: golden },
];

export function Footer() {
  return (
    <section className="bg-[#e84c3d] py-16 text-white">
      <div className="container mc-auto px-4">
        <div className="border-b border-white/20 pb-8">
        <h4 className="text-3xl font-semibold mb-8 text-center">Marcas que trabalhamos</h4>
        <div className="grid grid-cols-2 mb:grid-cols-6 gap-8">
            {brands.map((item, index) =>(
                <div key={index} className="bg-white p-4 rounded-lg flex items-center justify-center">
                    <Image
                    src={item.logo}
                    alt={item.name}
                    width={100}
                    height={50}
                    style={
                        {
                            width: "auto",
                        height: "auto"
                        }
                    }
                    className="object-contain"
                    quality={100}/>
                </div>
            ) )}
        </div>
        </div>
        <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 mt-5">
            <div>
                <h3 className="text-3xl font-semibold mb-2">Pet shop Dev</h3>
                <p className="mb-4">Cuidando do seu melhor amigo com amor e dedicação</p>
                <a href="#" className="bg-green-600 px-4 py-2 rounded-md">
                    Contato via WhatsApp
                </a>
            </div>
            <div>
                  <h3 className="text-3xl font-semibold mb-2">Contatos</h3>
                <p>email: teste@email</p>
                <p>endereço: rua xx, centro, Sao Paulo</p>
                <p>telefone: 44 99999999 </p>
                                
            </div>
            <div>
                  <h3 className="text-3xl font-semibold mb-2">Redes Sociais</h3>
              <div className="flex gap-3">
                <a href="#">
                    <FacebookLogo className="h-8 w-8"/>
                </a>
                <a href="#">
                    <InstagramLogo className="h-8 w-8"/>
                </a>
                <a href="#">
                    <YoutubeLogo className="h-8 w-8"/>
                </a>
              </div>
                                
            </div>

        </footer>
      </div>
    </section>
  );
}
