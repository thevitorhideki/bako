"use client";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const [flag, setFlag] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  // A chave escondida está nas imagens do carrossel: BAKO
  const correctFlag = "BAKODE";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (flag.toUpperCase() === correctFlag) {
      router.push("/bako");
    } else {
      setError("Flag incorreta! Tente novamente.");
      setTimeout(() => setError(""), 3000);
    }
  };

  return (
    <div className="flex flex-col gap-8 items-center justify-center min-h-screen p-8">
      <div className="text-center mb-8">
        <h1 className="font-bold text-4xl mb-4">🎯 CTF Challenge</h1>
        <p className="text-lg text-gray-600 mb-2">
          Encontre a flag escondida no carrossel
        </p>
        <p className="text-sm text-gray-500">
          Dica: Observe as imagens cuidadosamente...
        </p>
      </div>

      <div className="w-full max-w-md mb-8">
        <Carousel className="mx-auto">
          <CarouselContent>
            <CarouselItem>
              <div className="relative group">
                <Image
                  src={"/b.jpeg"}
                  alt="B"
                  width={500}
                  height={500}
                  className="rounded-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-6xl font-bold drop-shadow-lg">
                    B
                  </span>
                </div>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="relative group">
                <Image
                  src={"/a.jpeg"}
                  alt="A"
                  width={500}
                  height={500}
                  className="rounded-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-6xl font-bold drop-shadow-lg">
                    A
                  </span>
                </div>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="relative group">
                <Image
                  src={"/k.jpeg"}
                  alt="K"
                  width={500}
                  height={500}
                  className="rounded-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-6xl font-bold drop-shadow-lg">
                    K
                  </span>
                </div>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="relative group">
                <Image
                  src={"/o.jpeg"}
                  alt="O"
                  width={500}
                  height={500}
                  className="rounded-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-6xl font-bold drop-shadow-lg">
                    O
                  </span>
                </div>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="relative group">
                <Image
                  src={"/d.jpeg"}
                  alt="D"
                  width={500}
                  height={500}
                  className="rounded-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-6xl font-bold drop-shadow-lg">
                    D
                  </span>
                </div>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="relative group">
                <Image
                  src={"/edu.png"}
                  alt="Edu"
                  width={500}
                  height={500}
                  className="rounded-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-6xl font-bold drop-shadow-lg">
                    E
                  </span>
                </div>
              </div>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <div className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="flag"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Digite a flag encontrada:
            </label>
            <input
              type="text"
              id="flag"
              value={flag}
              onChange={(e) => setFlag(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Digite a flag aqui..."
              required
            />
          </div>
          {error && (
            <div className="text-red-500 text-sm text-center">{error}</div>
          )}
          <Button type="submit" className="w-full">
            Verificar Flag
          </Button>
        </div>
      </form>
    </div>
  );
}
