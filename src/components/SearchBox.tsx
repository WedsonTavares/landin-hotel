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

const SearchBox = () => {
  return (
    <div className="bg-pink">
      {/* input, calendario, data */}
      <div>
        {/* label */}
        <Label htmlFor="destination">Onde você está indo?</Label>
        {/* input e icon */}
        <div className="relative flex items-center mb-20">
          <Input placeholder="ex: Ribeirão Preto" id="destination" />
          <MapPin size={24} className="absolute right-6 text-black" />
        </div>
        {/* date pickers */}
        <div>
          <div>
            {/* check-in */}

            <Label htmlFor="check-in">Check-in</Label>
            <DatePicker />

          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchBox