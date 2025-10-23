'use client'
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { Label } from "./ui/label"
import { Checkbox } from "./ui/checkbox"
import { MapPin } from "lucide-react"

import { motion } from "framer-motion"
import { fadeIn } from "../../variants"

// Componentes
import DatePicker from "./DatePicker"
import GuestSelect from "./GuestSelect"

const SearchBox = () => {
  return (
    <div className="bg-pink p-4 md:p-6 rounded-md">
      {/* layout responsivo: 1 coluna em mobile, 3 colunas em md+ */}
      <div className="grid gap-4 md:grid-cols-3 items-start">
        {/* destino */}
        <div className="col-span-1">
          <Label htmlFor="destination">Onde você está indo?</Label>
          <div className="relative">
            <Input placeholder="ex: Ribeirão Preto" id="destination" />
            <MapPin size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-black" />
          </div>
        </div>

        {/* check-in / check-out: empilhar em mobile, lado a lado em md */}
        <div className="col-span-1 grid gap-2 md:grid-cols-2">
          <div>
            <Label htmlFor="check-in">Check-in</Label>
            <DatePicker />
          </div>
          <div>
            <Label htmlFor="check-out">Check-out</Label>
            <DatePicker />
          </div>
        </div>

        {/* pessoas */}
        <div className="col-span-1">
          <Label>Pessoas</Label>
          <div className="w-full">
            <GuestSelect />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchBox