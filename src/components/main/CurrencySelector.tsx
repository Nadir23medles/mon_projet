"use client";

import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { currencies } from "@/lib/currencies";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export default function CurrencySelector() {
  const [open, setOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("EUR");

  const currency = currencies.find((c) => c.code === selectedCurrency);

  const handleSelect = (code: string) => {
    setSelectedCurrency(code);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          role="combobox"
          aria-expanded={open}
          className="w-auto justify-start"
        >
          <div className="flex items-center gap-2">
            <span>{currency?.flag}</span>
            <span className="hidden sm:inline">
              {currency?.name} ({currency?.symbol})
            </span>
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[250px] p-0">
        <Command>
          <CommandInput placeholder="Rechercher une devise..." />
          <CommandList>
            <CommandEmpty>Aucune devise trouvée.</CommandEmpty>
            <CommandGroup>
              {currencies.map((c) => (
                <CommandItem
                  key={c.code}
                  value={c.code}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelect(c.code);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedCurrency === c.code ? "opacity-100" : "opacity-0"
                    )}
                  />
                  <div className="flex items-center gap-2">
                    <span>{c.flag}</span>
                    <span>
                      {c.name} ({c.symbol})
                    </span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
