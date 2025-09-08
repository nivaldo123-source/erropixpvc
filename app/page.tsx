"use client"

import Image from "next/image"
import { AlertTriangle, X, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCountdown } from "../hooks/useCountdown"
import { useState } from "react"

export default function PaymentPopup() {
  const [isOpen, setIsOpen] = useState(true)
  const { formattedTime, isExpired, minutes, seconds } = useCountdown(5)

  if (!isOpen) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-orange-900 flex items-center justify-center">
        <Button onClick={() => setIsOpen(true)} className="bg-orange-500 text-white hover:bg-orange-600">
          Abrir Notificação de Pagamento
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300">
        {/* Header with Privacy Logo - White Background */}
        <div className="bg-white text-center py-4 px-6 rounded-t-2xl relative border-b border-gray-100">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="mb-2">
            <Image
              src="/images/privacy-logo.webp"
              alt="Privacy"
              width={200}
              height={60}
              className="mx-auto h-8 w-auto"
            />
          </div>
        </div>

        {/* Orange Banner */}
        <div className="bg-orange-500 text-white py-3 px-6 flex items-center justify-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          <span className="font-bold text-sm">PAGAMENTO NÃO PROCESSADO</span>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Main Error Title */}
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold text-red-600">ERRO NO PAGAMENTO DO PIX</h1>
            <p className="text-sm text-gray-600">Ação Necessária</p>
          </div>

          {/* Countdown Timer - Most Prominent */}
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 text-center">
            <div className="text-sm font-medium text-red-700 mb-2">⏰ OFERTA VÁLIDA APENAS POR TEMPO LIMITADO!</div>
            <div className={`text-4xl font-bold ${isExpired ? "text-red-600" : "text-red-500"} mb-2`}>
              {isExpired ? "EXPIRADO" : formattedTime}
            </div>
            <div className="text-xs text-red-600 font-medium">
              {isExpired ? "Tempo esgotado - Acesso não liberado" : "Restam apenas alguns minutos!"}
            </div>
          </div>

          {/* Main Message */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-700 space-y-3">
                <p>
                  <strong>Houve uma instabilidade no sistema PIX</strong> e o seu pagamento não foi concluído.
                </p>
                <p>
                  ⚡ Para <strong className="text-orange-600">garantir acesso imediato ao conteúdo</strong>, é
                  necessário gerar um novo PIX agora.
                </p>
                <p>
                  Assim que o pagamento for confirmado, o valor anterior será automaticamente estornado, e você receberá
                  o acesso correto sem falhas. 🚀
                </p>
              </div>
            </div>
          </div>

          {/* Security Assurance */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-center justify-center gap-2 text-blue-700">
              <Shield className="h-4 w-4" />
              <p className="text-sm text-center">🔒 Pagamento 100% seguro - Estorno automático garantido</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="space-y-3">
            <Button
              disabled={isExpired}
              onClick={() => {
                if (!isExpired) {
                  window.open("https://ze-felipe-privacy.vercel.app/", "_blank")
                }
              }}
              className={`w-full py-4 text-lg font-bold rounded-xl transition-all duration-200 ${
                isExpired
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
              }`}
            >
              {isExpired ? "⏰ TEMPO EXPIRADO" : "👉 GERAR NOVO PIX E LIBERAR ACESSO"}
            </Button>

            {!isExpired && (
              <p className="text-xs text-center text-gray-500">Clique para acessar o conteúdo exclusivo</p>
            )}
          </div>

          {/* Footer Warning */}
          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-center text-gray-500">
              ⚠️ Se o novo PIX não for pago, o sistema não conseguirá liberar seu acesso.
            </p>
            <div className="flex justify-center items-center space-x-4 text-xs text-gray-400 mt-2">
              <span className="flex items-center gap-1">🔒 Sistema Seguro</span>
              <span>•</span>
              <span className="flex items-center gap-1">⚡ Acesso Imediato</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
