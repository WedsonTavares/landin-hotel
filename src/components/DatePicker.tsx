'use client'

import React, { useState } from 'react'
import { format } from 'date-fns'
import { Calendar as CalendarIcon } from 'lucide-react'
import { cn } from '../lib/utils'
import { Button } from './ui/button'
import { Calendar } from './ui/calendar'

import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'



const DatePicker: React.FC = () => {

    const [date, setDate] = useState<Date | undefined>(undefined)

    return (
        <div>
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant="default"
                        className={cn(
                            'w-full justify-between text-left font-medium',
                            !date && 'text-black'
                        )}
                    >
                        {date ? format(date, 'd MMM') : <span>Escolha uma data</span>}
                        <CalendarIcon className="mr-2 h-5 w-5 text-black" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg p-2 sm:p-4" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(newDate) => setDate(newDate)}
                        initialFocus

                    />
                </PopoverContent>
            </Popover>
        </div>
    )
}

export default DatePicker
