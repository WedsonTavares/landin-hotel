import * as React from "react"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/select"


const GuestSelect = () => {
    return (
        <div className="w-full">
            <Select>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Adicionar hóspedes" />
                </SelectTrigger>
                <SelectContent className="w-full max-w-xs">
                    <SelectGroup>
                        <SelectLabel>Pessoas</SelectLabel>
                        <SelectItem value="1">1</SelectItem>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="4">4</SelectItem>
                        <SelectItem value="5">5</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    )
}

export default GuestSelect

