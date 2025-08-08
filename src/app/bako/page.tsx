"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function BakoPage() {
  const [ipAddress, setIpAddress] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchIP = async () => {
      try {
        const response = await fetch("https://api.ipify.org?format=json");
        const data = await response.json();
        setIpAddress(data.ip);
      } catch (error) {
        console.error("Erro ao obter IP:", error);
        setIpAddress("Não foi possível obter o IP");
      } finally {
        setLoading(false);
      }
    };

    fetchIP();
  }, []);

  const handleGoBack = () => {
    router.push("/");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              🎉 Parabéns!
            </h1>
            <p className="text-gray-600">Você encontrou a flag correta!</p>
          </div>

          <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-white mb-2">
              Seu IP Address:
            </h2>
            {loading ? (
              <div className="text-white text-lg">Carregando...</div>
            ) : (
              <div className="text-white text-2xl font-mono font-bold break-all">
                {ipAddress}
              </div>
            )}
          </div>

          <div className="text-sm text-gray-500 mb-6">
            <p>
              Flag encontrada:{" "}
              <span className="font-mono font-bold text-green-600">BAKODE</span>
            </p>
          </div>

          <Button
            onClick={handleGoBack}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            Voltar ao Início
          </Button>
        </div>
      </div>
    </div>
  );
}
