"use client";

import { useState } from "react";
import ButtonPrimary from "../ui/ButtonPrimary";

export default function FormSimulator() {
  const [fund, setFund] = useState("");
  const [amount, setAmount] = useState("");
  const [term, setTerm] = useState("");

  return (
    <section className="flex flex-col md:flex-row items-center justify-between bg-white rounded-3xl shadow-2xl p-10 md:p-16 gap-10 w-full max-w-[100rem] mx-auto ">
      {/* Texto lateral */}
      <div className="flex flex-col md:w-1/3">
        <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
          <span className="text-vino">Simula</span> tu
          <br /> inversión
        </h2>

        <p className="mt-4 text-gray-600 text-lg sm:text-xl md:text-2xl">
          Calcula fácilmente cuánto podrías ganar según el monto y el plazo que
          elijas.
        </p>
      </div>

      {/* Formulario */}
      <form className="flex flex-col md:flex-row flex-wrap justify-between gap-6 w-full md:w-3/4">
        <div className="flex flex-col w-full md:w-[48%]">
          <label className="text-lg font-medium mb-2 text-gray-700">
            Selecciona el fondo
          </label>
          <select
            value={fund}
            onChange={(e) => setFund(e.target.value)}
            className="bg-gray-200 text-gray-700 rounded-full px-6 py-3 text-2xl  focus:outline-none"
          >
            <option value="">Seleccione</option>
            <option value="fondo1">Fondo 1</option>
            <option value="fondo2">Fondo 2</option>
          </select>
        </div>

        <div className="flex flex-col w-full md:w-[48%] h-30 ">
          <label className="text-lg font-medium mb-3 text-gray-700">
            ¿Cuánto quieres invertir?
          </label>
          <select
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-gray-200 text-gray-700 rounded-full px-6 py-3 text-2xl  focus:outline-none"
          >
            <option value="">Seleccione</option>
            <option value="50000">$50.000 COP</option>
            <option value="100000">$100.000 COP</option>
            <option value="500000">$500.000 COP</option>
          </select>
          <span className="text-base md:text-lg lg:text-md text-[#7A1E3A] mt-2">
            Monto mínimo $50.000 COP
          </span>
        </div>

        <div className="flex flex-col w-full md:w-[48%]">
          <label className="text-lg font-medium mb-2 text-gray-700">
            Plazo
          </label>
          <select
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="bg-gray-200 text-gray-700 rounded-full px-6 py-3 text-2xl  focus:outline-none"
          >
            <option value="">Seleccione</option>
            <option value="3m">3 meses</option>
            <option value="6m">6 meses</option>
            <option value="12m">12 meses</option>
          </select>
        </div>
        <div className="w-full mt-4 md:mt-0 md:w-[48%]">
          <ButtonPrimary className="!py-4 px-0 !mt-7" onClick={() => console.log("clic")}>
            Simular
          </ButtonPrimary>
        </div>
      </form>
    </section>
  );
}
